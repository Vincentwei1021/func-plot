import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "隐私政策 - 函数图像绘制器",
  description: "函数图像绘制器的隐私政策",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-full">
      <header className="border-b border-border bg-surface/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white text-sm font-bold shrink-0">
              fx
            </div>
            <span className="text-base font-bold text-foreground tracking-tight">
              函数图像绘制器
            </span>
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        <h1 className="text-2xl font-bold mb-6">隐私政策</h1>
        <div className="prose prose-sm text-foreground/80 space-y-4">
          <p>最后更新日期：2026年4月7日</p>

          <h2 className="text-lg font-semibold mt-6">信息收集</h2>
          <p>
            函数图像绘制器是一个纯客户端工具。您输入的函数表达式仅在您的浏览器中处理，我们不会收集、存储或传输您的数学表达式数据。
          </p>

          <h2 className="text-lg font-semibold mt-6">Cookie 和分析</h2>
          <p>
            本网站可能使用 Google AdSense 提供广告服务。Google
            可能会使用 Cookie 来提供相关广告。您可以通过浏览器设置管理 Cookie 偏好。
          </p>

          <h2 className="text-lg font-semibold mt-6">第三方服务</h2>
          <p>
            本网站使用 Google Fonts 加载字体资源，以及 Google AdSense 提供广告服务。这些服务可能会收集匿名的使用数据。
          </p>

          <h2 className="text-lg font-semibold mt-6">联系我们</h2>
          <p>
            如果您对本隐私政策有任何疑问，请通过 ToolboxLite 网站与我们联系。
          </p>
        </div>
      </main>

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
