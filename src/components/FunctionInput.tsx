"use client";

export interface FuncEntry {
  id: string;
  expr: string;
  color: string;
  visible: boolean;
}

const COLORS = ["#4f46e5", "#e11d48", "#059669", "#d97706", "#7c3aed"];

interface Props {
  functions: FuncEntry[];
  onChange: (fns: FuncEntry[]) => void;
}

export default function FunctionInput({ functions, onChange }: Props) {
  const addFunction = () => {
    if (functions.length >= 5) return;
    const color = COLORS[functions.length % COLORS.length];
    onChange([
      ...functions,
      { id: crypto.randomUUID(), expr: "", color, visible: true },
    ]);
  };

  const updateExpr = (id: string, expr: string) => {
    onChange(functions.map((f) => (f.id === id ? { ...f, expr } : f)));
  };

  const updateColor = (id: string, color: string) => {
    onChange(functions.map((f) => (f.id === id ? { ...f, color } : f)));
  };

  const toggleVisible = (id: string) => {
    onChange(
      functions.map((f) =>
        f.id === id ? { ...f, visible: !f.visible } : f
      )
    );
  };

  const removeFunction = (id: string) => {
    if (functions.length <= 1) return;
    onChange(functions.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground/80 tracking-wide uppercase">
        函数表达式
      </h3>
      {functions.map((f, i) => (
        <div
          key={f.id}
          className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 transition-shadow focus-within:ring-2 focus-within:ring-primary/30"
        >
          <span
            className="text-xs font-bold shrink-0 w-5 text-center"
            style={{ color: f.color }}
          >
            f{i + 1}
          </span>
          <span className="text-muted text-sm shrink-0">=</span>
          <input
            type="text"
            value={f.expr}
            onChange={(e) => updateExpr(f.id, e.target.value)}
            placeholder="例如: x^2, sin(x)"
            className="flex-1 min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted/60"
          />
          <input
            type="color"
            value={f.color}
            onChange={(e) => updateColor(f.id, e.target.value)}
            className="w-6 h-6 rounded cursor-pointer border-0 p-0 shrink-0"
            title="选择颜色"
          />
          <button
            onClick={() => toggleVisible(f.id)}
            className="shrink-0 w-7 h-7 flex items-center justify-center rounded hover:bg-border/50 transition-colors"
            title={f.visible ? "隐藏" : "显示"}
          >
            {f.visible ? (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-muted"
              >
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
          <button
            onClick={() => removeFunction(f.id)}
            disabled={functions.length <= 1}
            className="shrink-0 w-7 h-7 flex items-center justify-center rounded hover:bg-red-50 hover:text-red-500 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            title="删除"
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
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>
      ))}
      {functions.length < 5 && (
        <button
          onClick={addFunction}
          className="w-full py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg border border-dashed border-primary/30 transition-colors"
        >
          + 添加函数
        </button>
      )}
    </div>
  );
}
