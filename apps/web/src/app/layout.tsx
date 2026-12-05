import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOPT 데모데이",
  description: "SOPT 데모데이 프로젝트 전시",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">
        <header className="border-b border-white/10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
            <Link href="/" className="text-lg font-bold tracking-tight">
              SOPT <span className="text-indigo-400">데모데이</span>
            </Link>
            <span className="text-sm text-white/50">Projects Showcase</span>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-6 py-10">{children}</main>
        <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40">
          © SOPT Demoday
        </footer>
      </body>
    </html>
  );
}
