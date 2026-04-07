import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "服务条款 - 函数图像绘制器",
  description: "函数图像绘制器的服务条款",
};

export default function TermsPage() {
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
        <h1 className="text-2xl font-bold mb-6">服务条款</h1>
        <div className="prose prose-sm text-foreground/80 space-y-4">
          <p>最后更新日期：2026年4月7日</p>

          <h2 className="text-lg font-semibold mt-6">使用条款</h2>
          <p>
            欢迎使用函数图像绘制器。使用本工具即表示您同意遵守以下条款。本工具免费提供，仅供教育和学习目的使用。
          </p>

          <h2 className="text-lg font-semibold mt-6">服务说明</h2>
          <p>
            函数图像绘制器是一个在线数学函数图形绘制工具，支持多种常见函数类型的可视化。所有计算均在您的浏览器中完成。
          </p>

          <h2 className="text-lg font-semibold mt-6">免责声明</h2>
          <p>
            本工具仅供参考和辅助学习使用。我们不对因使用本工具产生的计算结果的准确性做出任何保证。请勿将本工具用于需要精确计算的专业场景。
          </p>

          <h2 className="text-lg font-semibold mt-6">知识产权</h2>
          <p>
            本网站的设计、代码和内容版权归 ToolboxLite 所有。您可以自由使用本工具生成的图像用于教学和学习。
          </p>

          <h2 className="text-lg font-semibold mt-6">条款变更</h2>
          <p>
            我们保留随时修改本服务条款的权利。修改后继续使用本服务即表示您接受更新后的条款。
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
