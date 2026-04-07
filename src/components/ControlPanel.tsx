"use client";

import { ViewRange } from "@/lib/plotter";

interface Props {
  range: ViewRange;
  showGrid: boolean;
  onRangeChange: (range: ViewRange) => void;
  onGridToggle: () => void;
  onExport: () => void;
  onPrint: () => void;
}

export default function ControlPanel({
  range,
  showGrid,
  onRangeChange,
  onGridToggle,
  onExport,
  onPrint,
}: Props) {
  const zoom = (factor: number) => {
    const xCenter = (range.xMin + range.xMax) / 2;
    const yCenter = (range.yMin + range.yMax) / 2;
    const xHalf = ((range.xMax - range.xMin) / 2) * factor;
    const yHalf = ((range.yMax - range.yMin) / 2) * factor;
    onRangeChange({
      xMin: xCenter - xHalf,
      xMax: xCenter + xHalf,
      yMin: yCenter - yHalf,
      yMax: yCenter + yHalf,
    });
  };

  const reset = () => {
    onRangeChange({ xMin: -10, xMax: 10, yMin: -10, yMax: 10 });
  };

  const updateRange = (key: keyof ViewRange, value: string) => {
    const num = parseFloat(value);
    if (isNaN(num)) return;
    onRangeChange({ ...range, [key]: num });
  };

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-foreground/80 tracking-wide uppercase">
        坐标范围
      </h3>

      <div className="grid grid-cols-2 gap-2">
        <div>
          <label className="text-xs text-muted block mb-1">X 最小</label>
          <input
            type="number"
            value={range.xMin}
            onChange={(e) => updateRange("xMin", e.target.value)}
            className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">X 最大</label>
          <input
            type="number"
            value={range.xMax}
            onChange={(e) => updateRange("xMax", e.target.value)}
            className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">Y 最小</label>
          <input
            type="number"
            value={range.yMin}
            onChange={(e) => updateRange("yMin", e.target.value)}
            className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div>
          <label className="text-xs text-muted block mb-1">Y 最大</label>
          <input
            type="number"
            value={range.yMax}
            onChange={(e) => updateRange("yMax", e.target.value)}
            className="w-full rounded-md border border-border bg-surface px-2.5 py-1.5 text-sm outline-none focus:ring-2 focus:ring-primary/30"
          />
        </div>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => zoom(0.7)}
          className="flex-1 py-1.5 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
        >
          放大
        </button>
        <button
          onClick={() => zoom(1.4)}
          className="flex-1 py-1.5 text-sm font-medium bg-primary text-white rounded-md hover:bg-primary-dark transition-colors"
        >
          缩小
        </button>
        <button
          onClick={reset}
          className="flex-1 py-1.5 text-sm font-medium border border-border rounded-md hover:bg-border/30 transition-colors"
        >
          重置
        </button>
      </div>

      <button
        onClick={onGridToggle}
        className={`w-full py-1.5 text-sm font-medium rounded-md border transition-colors ${
          showGrid
            ? "bg-primary/10 border-primary/30 text-primary"
            : "border-border text-muted hover:bg-border/30"
        }`}
      >
        {showGrid ? "网格: 开" : "网格: 关"}
      </button>

      <div className="flex gap-2 pt-2 border-t border-border">
        <button
          onClick={onExport}
          className="flex-1 py-1.5 text-sm font-medium border border-border rounded-md hover:bg-border/30 transition-colors flex items-center justify-center gap-1.5"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          导出 PNG
        </button>
        <button
          onClick={onPrint}
          className="flex-1 py-1.5 text-sm font-medium border border-border rounded-md hover:bg-border/30 transition-colors flex items-center justify-center gap-1.5"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 6 2 18 2 18 9" />
            <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
            <rect x="6" y="14" width="12" height="8" />
          </svg>
          打印
        </button>
      </div>
    </div>
  );
}
