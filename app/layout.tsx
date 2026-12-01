import type { Metadata } from 'next';
import './globals.css';
import SplashCursor from './splash-cursor';

export const metadata: Metadata = {
  title: '谢达 XIE DA — AI 应用落地 · 小程序/网页与 AIGC 创作',
  description: '谢达的个人作品集：结合 GPT / Claude 等 AI 能力推进微信小程序、网页、桌面自动化工具与 AIGC 视觉视频落地。',
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}<SplashCursor /></body></html>;
}
