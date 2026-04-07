"use client";

import { useRef, useEffect, useCallback, useState } from "react";
import { FuncEntry } from "./FunctionInput";
import {
  compileExpression,
  evaluateRange,
  findSpecialPoints,
} from "@/lib/evaluator";
import { renderPlot, canvasToWorld, ViewRange, PlotFunction } from "@/lib/plotter";

interface Props {
  functions: FuncEntry[];
  range: ViewRange;
  showGrid: boolean;
  onRangeChange: (range: ViewRange) => void;
}

export default function GraphCanvas({
  functions,
  range,
  showGrid,
  onRangeChange,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 600, h: 450 });
  const [hoverPoint, setHoverPoint] = useState<{
    x: number;
    y: number;
  } | null>(null);

  // track drag state with ref to avoid stale closures
  const dragRef = useRef<{
    dragging: boolean;
    startCx: number;
    startCy: number;
    startRange: ViewRange;
  } | null>(null);

  // resize observer
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect;
        const height = Math.max(300, Math.min(width * 0.75, 600));
        setSize({ w: Math.floor(width), h: Math.floor(height) });
      }
    });

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size.w * dpr;
    canvas.height = size.h * dpr;

    const steps = Math.max(500, size.w * 2);

    const plotFunctions: PlotFunction[] = functions
      .filter((f) => f.expr.trim())
      .map((f) => {
        const fn = compileExpression(f.expr);
        if (!fn) {
          return {
            points: [],
            color: f.color,
            visible: f.visible,
            specialPoints: [],
          };
        }
        return {
          points: evaluateRange(fn, range.xMin, range.xMax, steps),
          color: f.color,
          visible: f.visible,
          specialPoints: findSpecialPoints(fn, range.xMin, range.xMax),
        };
      });

    renderPlot(ctx, range, plotFunctions, { showGrid, dpr }, hoverPoint);
  }, [functions, range, showGrid, size, hoverPoint]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;

      // handle drag
      const drag = dragRef.current;
      if (drag?.dragging) {
        const dxPx = cx - drag.startCx;
        const dyPx = cy - drag.startCy;

        const xRange = drag.startRange.xMax - drag.startRange.xMin;
        const yRange = drag.startRange.yMax - drag.startRange.yMin;

        const dx = -(dxPx / rect.width) * xRange;
        const dy = (dyPx / rect.height) * yRange;

        onRangeChange({
          xMin: drag.startRange.xMin + dx,
          xMax: drag.startRange.xMax + dx,
          yMin: drag.startRange.yMin + dy,
          yMax: drag.startRange.yMax + dy,
        });
        return;
      }

      const [wx, wy] = canvasToWorld(cx, cy, range, rect.width, rect.height);

      // snap to nearest function
      const activeFns = functions.filter((f) => f.visible && f.expr.trim());
      let bestY = wy;
      let bestDist = Infinity;
      for (const f of activeFns) {
        const fn = compileExpression(f.expr);
        if (!fn) continue;
        const fy = fn(wx);
        if (!isFinite(fy)) continue;
        const [, fcy] = [0, ((range.yMax - fy) / (range.yMax - range.yMin)) * rect.height];
        const dist = Math.abs(fcy - cy);
        if (dist < 30 && dist < bestDist) {
          bestDist = dist;
          bestY = fy;
        }
      }

      setHoverPoint({ x: wx, y: bestY });
    },
    [functions, range, onRangeChange]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent<HTMLCanvasElement>) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;
      dragRef.current = {
        dragging: true,
        startCx: e.clientX - rect.left,
        startCy: e.clientY - rect.top,
        startRange: { ...range },
      };
    },
    [range]
  );

  const handleMouseUp = useCallback(() => {
    if (dragRef.current) {
      dragRef.current.dragging = false;
      dragRef.current = null;
    }
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent<HTMLCanvasElement>) => {
      e.preventDefault();

      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect) return;

      const cx = e.clientX - rect.left;
      const cy = e.clientY - rect.top;
      const [wx, wy] = canvasToWorld(cx, cy, range, rect.width, rect.height);

      const factor = e.deltaY > 0 ? 1.15 : 1 / 1.15;

      onRangeChange({
        xMin: wx + (range.xMin - wx) * factor,
        xMax: wx + (range.xMax - wx) * factor,
        yMin: wy + (range.yMin - wy) * factor,
        yMax: wy + (range.yMax - wy) * factor,
      });
    },
    [range, onRangeChange]
  );

  return (
    <div
      ref={containerRef}
      className="w-full rounded-xl border border-border bg-surface overflow-hidden shadow-sm"
    >
      <canvas
        ref={canvasRef}
        width={size.w}
        height={size.h}
        style={{ width: size.w, height: size.h, cursor: "crosshair" }}
        onMouseMove={handleMouseMove}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseLeave={() => {
          setHoverPoint(null);
          handleMouseUp();
        }}
        onWheel={handleWheel}
      />
    </div>
  );
}
