import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-sc",
});

export const metadata: Metadata = {
  title: "函数图像绘制器 - 在线数学函数图形工具",
  description:
    "免费在线函数图像绘制工具，支持多函数叠加、坐标轴调节、特殊点标注、导出PNG。适用于初高中数学教学。",
  keywords:
    "函数图像绘制, 数学函数图形, 在线画函数图, 函数图像工具",
  metadataBase: new URL("https://func.toolboxlite.com"),
  alternates: {
    canonical: "https://func.toolboxlite.com",
  },
  openGraph: {
    title: "函数图像绘制器 - 在线数学函数图形工具",
    description:
      "免费在线函数图像绘制工具，支持多函数叠加、坐标轴调节、特殊点标注、导出PNG。适用于初高中数学教学。",
    url: "https://func.toolboxlite.com",
    siteName: "函数图像绘制器",
    locale: "zh_CN",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "函数图像绘制器",
  url: "https://func.toolboxlite.com",
  description:
    "免费在线函数图像绘制工具，支持多函数叠加、坐标轴调节、特殊点标注、导出PNG。适用于初高中数学教学。",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "CNY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className={`${notoSansSC.variable} h-full antialiased`}>
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-5881105388002876"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
