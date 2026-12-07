import type { Metadata } from "next";
import { Funnel_Display, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const funnel = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-funnel",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-data",
  display: "swap",
});

export const metadata: Metadata = {
  title: "X Wallet 月报 · 组件规范",
  description: "ui-sdk 组件在 X Wallet 月报视觉规范下的呈现",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      className={`${funnel.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav className="lib-nav" aria-label="组件库切换">
          <Link href="/">ui-sdk</Link>
          <Link href="/astryx">astryx</Link>
        </nav>
        {children}
      </body>
    </html>
  );
}
