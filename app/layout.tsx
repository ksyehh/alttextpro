import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "./AuthContext";
import { HeaderBar } from "./HeaderBar";
import { MainGate } from "./MainGate";
import { ViewportController } from "./ViewportController";
import { Footer } from "./Footer";

/**
 * 注意：此处不定义 `title`/`description` 等 metadata。
 * metadata 由每个页面（目前首页 page.tsx 的 generateMetadata）按场景动态提供，
 * 以便支持 `seo-001-no-title` 这类"删除 title"的场景。若 layout 设了 title，会
 * 作为 fallback 合并到所有页面导致删不掉。
 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AuthProvider>
          <div className="flex min-h-screen flex-col bg-gradient-to-br from-blue-50 via-white to-blue-100/80 text-zinc-950 dark:from-blue-950/40 dark:via-black dark:to-blue-900/30 dark:text-zinc-50">
            <HeaderBar />
            <ViewportController />
            <MainGate>{children}</MainGate>
            <Footer />
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}
