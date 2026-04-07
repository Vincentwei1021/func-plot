import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "函数图像绘制器 - 在线数学函数图形工具";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #4f46e5 0%, #6366f1 50%, #818cf8 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 80,
            marginBottom: 20,
          }}
        >
          📈
        </div>
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: "#ffffff",
            marginBottom: 16,
            letterSpacing: "-0.02em",
          }}
        >
          函数图像绘制器
        </div>
        <div
          style={{
            fontSize: 24,
            color: "rgba(255,255,255,0.85)",
            maxWidth: 700,
            textAlign: "center",
            lineHeight: 1.5,
          }}
        >
          免费在线数学函数图形工具
        </div>
        <div
          style={{
            fontSize: 18,
            color: "rgba(255,255,255,0.6)",
            marginTop: 32,
          }}
        >
          func.toolboxlite.com
        </div>
      </div>
    ),
    { ...size }
  );
}
