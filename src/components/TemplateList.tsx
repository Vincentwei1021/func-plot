"use client";

interface Props {
  onSelect: (expr: string) => void;
}

const TEMPLATES = [
  { name: "一次函数", expr: "2*x + 1" },
  { name: "二次函数", expr: "x^2 - 2*x - 3" },
  { name: "三次函数", expr: "x^3" },
  { name: "正弦函数", expr: "sin(x)" },
  { name: "余弦函数", expr: "cos(x)" },
  { name: "正切函数", expr: "tan(x)" },
  { name: "指数函数", expr: "2^x" },
  { name: "对数函数", expr: "log(x) / log(10)" },
  { name: "绝对值", expr: "abs(x)" },
  { name: "反比例", expr: "1/x" },
];

export default function TemplateList({ onSelect }: Props) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-foreground/80 tracking-wide uppercase">
        常用函数模板
      </h3>
      <div className="flex flex-wrap gap-1.5">
        {TEMPLATES.map((t) => (
          <button
            key={t.expr}
            onClick={() => onSelect(t.expr)}
            className="px-2.5 py-1 text-xs font-medium rounded-md border border-border hover:border-primary/40 hover:bg-primary/5 hover:text-primary transition-colors"
            title={`y = ${t.expr}`}
          >
            {t.name}
          </button>
        ))}
      </div>
    </div>
  );
}
