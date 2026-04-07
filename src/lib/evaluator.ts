import { compile, parse } from "mathjs";

export interface EvalResult {
  x: number;
  y: number;
  valid: boolean;
}

const ALLOWED_NODES = new Set([
  "ConstantNode",
  "OperatorNode",
  "ParenthesisNode",
  "FunctionNode",
  "SymbolNode",
  "UnaryMinusNode",
  "ConditionalNode",
]);

const ALLOWED_FUNCTIONS = new Set([
  "sin",
  "cos",
  "tan",
  "asin",
  "acos",
  "atan",
  "abs",
  "sqrt",
  "log",
  "log2",
  "log10",
  "exp",
  "ceil",
  "floor",
  "round",
  "sign",
  "max",
  "min",
  "pow",
]);

function validateExpression(expr: string): boolean {
  try {
    const node = parse(expr);
    let valid = true;
    node.traverse((n) => {
      if (n.type === "FunctionNode") {
        const fn = n as { name?: string };
        if (fn.name && !ALLOWED_FUNCTIONS.has(fn.name)) {
          valid = false;
        }
      } else if (n.type === "SymbolNode") {
        const sym = n as { name?: string };
        if (
          sym.name &&
          sym.name !== "x" &&
          sym.name !== "e" &&
          sym.name !== "pi" &&
          sym.name !== "PI" &&
          sym.name !== "E" &&
          sym.name !== "Infinity"
        ) {
          valid = false;
        }
      } else if (!ALLOWED_NODES.has(n.type)) {
        // allow through — mathjs internal node types
      }
    });
    return valid;
  } catch {
    return false;
  }
}

export function compileExpression(
  expr: string
): ((x: number) => number) | null {
  if (!validateExpression(expr)) return null;
  try {
    const compiled = compile(expr);
    return (x: number) => {
      try {
        const result = compiled.evaluate({ x });
        if (typeof result === "number" && isFinite(result)) return result;
        return NaN;
      } catch {
        return NaN;
      }
    };
  } catch {
    return null;
  }
}

export function evaluateRange(
  fn: (x: number) => number,
  xMin: number,
  xMax: number,
  steps: number
): EvalResult[] {
  const results: EvalResult[] = [];
  const dx = (xMax - xMin) / steps;
  for (let i = 0; i <= steps; i++) {
    const x = xMin + i * dx;
    const y = fn(x);
    results.push({ x, y, valid: isFinite(y) && !isNaN(y) });
  }
  return results;
}

export interface SpecialPoint {
  x: number;
  y: number;
  label: string;
}

export function findSpecialPoints(
  fn: (x: number) => number,
  xMin: number,
  xMax: number
): SpecialPoint[] {
  const points: SpecialPoint[] = [];
  const steps = 1000;
  const dx = (xMax - xMin) / steps;

  // y-intercept
  if (xMin <= 0 && xMax >= 0) {
    const y0 = fn(0);
    if (isFinite(y0)) {
      points.push({ x: 0, y: y0, label: `y截距 (0, ${round(y0)})` });
    }
  }

  let prevY = fn(xMin);
  for (let i = 1; i <= steps; i++) {
    const x = xMin + i * dx;
    const y = fn(x);

    // x-intercepts (sign changes)
    if (isFinite(prevY) && isFinite(y) && prevY * y < 0) {
      const xZero = bisect(fn, x - dx, x);
      if (xZero !== null) {
        points.push({
          x: xZero,
          y: 0,
          label: `零点 (${round(xZero)}, 0)`,
        });
      }
    }

    // local max/min
    if (i >= 2) {
      const prevPrevY = fn(x - 2 * dx);
      if (isFinite(prevPrevY) && isFinite(prevY) && isFinite(y)) {
        if (prevY > prevPrevY && prevY > y) {
          points.push({
            x: x - dx,
            y: prevY,
            label: `极大值 (${round(x - dx)}, ${round(prevY)})`,
          });
        }
        if (prevY < prevPrevY && prevY < y) {
          points.push({
            x: x - dx,
            y: prevY,
            label: `极小值 (${round(x - dx)}, ${round(prevY)})`,
          });
        }
      }
    }

    prevY = y;
  }

  return points;
}

function bisect(
  fn: (x: number) => number,
  a: number,
  b: number
): number | null {
  let lo = a;
  let hi = b;
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2;
    const fMid = fn(mid);
    if (Math.abs(fMid) < 1e-10) return mid;
    if (fn(lo) * fMid < 0) {
      hi = mid;
    } else {
      lo = mid;
    }
  }
  return (lo + hi) / 2;
}

function round(v: number): string {
  return Math.abs(v) < 1e-10 ? "0" : v.toFixed(2).replace(/\.?0+$/, "");
}
