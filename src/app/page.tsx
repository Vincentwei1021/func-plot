"use client";

import { useState, useCallback, useRef } from "react";
import FunctionInput, { FuncEntry } from "@/components/FunctionInput";
import GraphCanvas from "@/components/GraphCanvas";
import ControlPanel from "@/components/ControlPanel";
import TemplateList from "@/components/TemplateList";
import { ViewRange } from "@/lib/plotter";

const DEFAULT_RANGE: ViewRange = { xMin: -10, xMax: 10, yMin: -10, yMax: 10 };

export default function Home() {
  const [functions, setFunctions] = useState<FuncEntry[]>([
    { id: "init", expr: "x^2", color: "#4f46e5", visible: true },
  ]);
  const [range, setRange] = useState<ViewRange>(DEFAULT_RANGE);
  const [showGrid, setShowGrid] = useState(true);
  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const handleTemplateSelect = useCallback(
    (expr: string) => {
      const first = functions[0];
      if (first && !first.expr.trim()) {
        setFunctions(
          functions.map((f, i) => (i === 0 ? { ...f, expr } : f))
        );
      } else if (functions.length < 5) {
        const colors = ["#4f46e5", "#e11d48", "#059669", "#d97706", "#7c3aed"];
        setFunctions([
          ...functions,
          {
            id: crypto.randomUUID(),
            expr,
            color: colors[functions.length % colors.length],
            visible: true,
          },
        ]);
      } else {
        setFunctions(
          functions.map((f, i) =>
            i === functions.length - 1 ? { ...f, expr } : f
          )
        );
      }
    },
    [functions]
  );

  const handleExport = useCallback(() => {
    const canvas = canvasContainerRef.current?.querySelector("canvas");
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = "函数图像.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }, []);

  const handlePrint = useCallback(() => {
    window.print();
  }, []);

  return (
    <div className="flex flex-col min-h-full">
      {/* header */}
      <header className="border-b border-border bg-surface/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
            fx
          </div>
          <h1 className="text-base font-bold text-foreground tracking-tight">
            函数图像绘制器
          </h1>
          <span className="hidden sm:inline text-xs text-muted">
            在线数学函数图形工具
          </span>
        </div>
      </header>

      {/* main content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-5">
        <div className="flex flex-col lg:flex-row gap-5">
          {/* sidebar */}
          <aside className="lg:w-72 xl:w-80 shrink-0 space-y-5">
            <FunctionInput functions={functions} onChange={setFunctions} />
            <TemplateList onSelect={handleTemplateSelect} />
            <ControlPanel
              range={range}
              showGrid={showGrid}
              onRangeChange={setRange}
              onGridToggle={() => setShowGrid((g) => !g)}
              onExport={handleExport}
              onPrint={handlePrint}
            />
          </aside>

          {/* canvas */}
          <div ref={canvasContainerRef} className="flex-1 min-w-0">
            <GraphCanvas
              functions={functions}
              range={range}
              showGrid={showGrid}
              onRangeChange={setRange}
            />
            <p className="mt-2 text-xs text-muted text-center">
              滚轮缩放 · 拖拽平移 · 悬停查看坐标
            </p>
          </div>
        </div>
      </main>

      {/* footer */}
      <footer className="border-t border-border py-3 min-h-[44px] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted">
          <span>&copy; 2026 ToolboxLite</span>
          <div className="flex gap-4">
            <a href="/privacy" className="hover:text-foreground transition-colors py-3 min-h-[44px] inline-flex items-center">
              隐私政策
            </a>
            <a href="/terms" className="hover:text-foreground transition-colors py-3 min-h-[44px] inline-flex items-center">
              服务条款
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
