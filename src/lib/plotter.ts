import { EvalResult, SpecialPoint } from "./evaluator";

export interface ViewRange {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface PlotFunction {
  points: EvalResult[];
  color: string;
  visible: boolean;
  specialPoints: SpecialPoint[];
}

interface PlotOptions {
  showGrid: boolean;
  dpr: number;
}

function worldToCanvas(
  x: number,
  y: number,
  range: ViewRange,
  w: number,
  h: number
): [number, number] {
  const cx = ((x - range.xMin) / (range.xMax - range.xMin)) * w;
  const cy = ((range.yMax - y) / (range.yMax - range.yMin)) * h;
  return [cx, cy];
}

function canvasToWorld(
  cx: number,
  cy: number,
  range: ViewRange,
  w: number,
  h: number
): [number, number] {
  const x = range.xMin + (cx / w) * (range.xMax - range.xMin);
  const y = range.yMax - (cy / h) * (range.yMax - range.yMin);
  return [x, y];
}

export { canvasToWorld };

function niceStep(range: number): number {
  const rough = range / 8;
  const pow = Math.pow(10, Math.floor(Math.log10(rough)));
  const norm = rough / pow;
  if (norm < 1.5) return pow;
  if (norm < 3.5) return 2 * pow;
  if (norm < 7.5) return 5 * pow;
  return 10 * pow;
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  range: ViewRange,
  w: number,
  h: number
) {
  const xStep = niceStep(range.xMax - range.xMin);
  const yStep = niceStep(range.yMax - range.yMin);

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;

  // vertical grid
  const x0 = Math.ceil(range.xMin / xStep) * xStep;
  for (let x = x0; x <= range.xMax; x += xStep) {
    const [cx] = worldToCanvas(x, 0, range, w, h);
    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();
  }

  // horizontal grid
  const y0 = Math.ceil(range.yMin / yStep) * yStep;
  for (let y = y0; y <= range.yMax; y += yStep) {
    const [, cy] = worldToCanvas(0, y, range, w, h);
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();
  }
}

function drawAxes(
  ctx: CanvasRenderingContext2D,
  range: ViewRange,
  w: number,
  h: number
) {
  const xStep = niceStep(range.xMax - range.xMin);
  const yStep = niceStep(range.yMax - range.yMin);

  // axes lines
  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1.5;

  // x-axis
  if (range.yMin <= 0 && range.yMax >= 0) {
    const [, axisY] = worldToCanvas(0, 0, range, w, h);
    ctx.beginPath();
    ctx.moveTo(0, axisY);
    ctx.lineTo(w, axisY);
    ctx.stroke();
  }

  // y-axis
  if (range.xMin <= 0 && range.xMax >= 0) {
    const [axisX] = worldToCanvas(0, 0, range, w, h);
    ctx.beginPath();
    ctx.moveTo(axisX, 0);
    ctx.lineTo(axisX, h);
    ctx.stroke();
  }

  // tick marks and labels
  ctx.fillStyle = "#64748b";
  ctx.font = "11px 'Noto Sans SC', sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";

  const x0 = Math.ceil(range.xMin / xStep) * xStep;
  for (let x = x0; x <= range.xMax; x += xStep) {
    if (Math.abs(x) < xStep * 0.01) continue;
    const [cx, cy] = worldToCanvas(x, 0, range, w, h);
    const tickY = range.yMin <= 0 && range.yMax >= 0 ? cy : h - 5;

    ctx.beginPath();
    ctx.moveTo(cx, tickY - 4);
    ctx.lineTo(cx, tickY + 4);
    ctx.stroke();

    const label = formatTick(x);
    ctx.fillText(label, cx, tickY + 6);
  }

  ctx.textAlign = "right";
  ctx.textBaseline = "middle";

  const y0 = Math.ceil(range.yMin / yStep) * yStep;
  for (let y = y0; y <= range.yMax; y += yStep) {
    if (Math.abs(y) < yStep * 0.01) continue;
    const [cx, cy] = worldToCanvas(0, y, range, w, h);
    const tickX = range.xMin <= 0 && range.xMax >= 0 ? cx : 5;

    ctx.beginPath();
    ctx.moveTo(tickX - 4, cy);
    ctx.lineTo(tickX + 4, cy);
    ctx.stroke();

    const label = formatTick(y);
    ctx.fillText(label, tickX - 6, cy);
  }

  // origin label
  if (
    range.xMin <= 0 &&
    range.xMax >= 0 &&
    range.yMin <= 0 &&
    range.yMax >= 0
  ) {
    const [ox, oy] = worldToCanvas(0, 0, range, w, h);
    ctx.textAlign = "right";
    ctx.textBaseline = "top";
    ctx.fillText("O", ox - 6, oy + 6);
  }
}

function formatTick(v: number): string {
  if (Number.isInteger(v)) return v.toString();
  return v.toFixed(1).replace(/\.0$/, "");
}

const DISCONTINUITY_THRESHOLD = 100;

function drawCurve(
  ctx: CanvasRenderingContext2D,
  points: EvalResult[],
  color: string,
  range: ViewRange,
  w: number,
  h: number
) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let drawing = false;

  const yRange = range.yMax - range.yMin;

  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (!p.valid) {
      drawing = false;
      continue;
    }

    const [cx, cy] = worldToCanvas(p.x, p.y, range, w, h);

    if (!drawing) {
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      drawing = true;
    } else {
      const prev = points[i - 1];
      if (
        prev.valid &&
        Math.abs(p.y - prev.y) > yRange * DISCONTINUITY_THRESHOLD
      ) {
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx, cy);
      } else {
        ctx.lineTo(cx, cy);
      }
    }
  }

  if (drawing) ctx.stroke();
}

function drawSpecialPoints(
  ctx: CanvasRenderingContext2D,
  pts: SpecialPoint[],
  color: string,
  range: ViewRange,
  w: number,
  h: number
) {
  for (const p of pts) {
    if (p.x < range.xMin || p.x > range.xMax) continue;
    if (p.y < range.yMin || p.y > range.yMax) continue;

    const [cx, cy] = worldToCanvas(p.x, p.y, range, w, h);

    // dot
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();

    // white outline
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // label
    ctx.fillStyle = "#334155";
    ctx.font = "bold 10px 'Noto Sans SC', sans-serif";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(p.label, cx + 7, cy - 5);
  }
}

export function renderPlot(
  ctx: CanvasRenderingContext2D,
  range: ViewRange,
  functions: PlotFunction[],
  options: PlotOptions,
  hoverPoint?: { x: number; y: number } | null
) {
  const { dpr } = options;
  const w = ctx.canvas.width / dpr;
  const h = ctx.canvas.height / dpr;

  ctx.save();
  ctx.scale(dpr, dpr);

  // clear
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, w, h);

  // grid
  if (options.showGrid) {
    drawGrid(ctx, range, w, h);
  }

  // axes
  drawAxes(ctx, range, w, h);

  // curves
  for (const f of functions) {
    if (!f.visible) continue;
    drawCurve(ctx, f.points, f.color, range, w, h);
    drawSpecialPoints(ctx, f.specialPoints, f.color, range, w, h);
  }

  // hover crosshair
  if (hoverPoint) {
    const [cx, cy] = worldToCanvas(hoverPoint.x, hoverPoint.y, range, w, h);

    ctx.strokeStyle = "rgba(79, 70, 229, 0.3)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);

    ctx.beginPath();
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, h);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(w, cy);
    ctx.stroke();

    ctx.setLineDash([]);

    // point
    ctx.fillStyle = "#4f46e5";
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();

    // coords label
    const label = `(${hoverPoint.x.toFixed(2)}, ${hoverPoint.y.toFixed(2)})`;
    ctx.font = "bold 12px 'Noto Sans SC', sans-serif";
    const textW = ctx.measureText(label).width;
    const lx = cx + 12 + textW > w ? cx - textW - 12 : cx + 12;
    const ly = cy - 10 < 0 ? cy + 20 : cy - 10;

    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillRect(lx - 4, ly - 14, textW + 8, 20);
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    ctx.strokeRect(lx - 4, ly - 14, textW + 8, 20);

    ctx.fillStyle = "#1e293b";
    ctx.textAlign = "left";
    ctx.textBaseline = "bottom";
    ctx.fillText(label, lx, ly + 2);
  }

  ctx.restore();
}
