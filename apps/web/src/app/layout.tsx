import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "@/components/NavBar";

export const metadata: Metadata = {
  title: "SOPT 데모데이",
  description: "SOPT 데모데이 프로젝트 전시",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        <div
          className="mx-auto flex min-h-screen max-w-3xl flex-col"
          style={{ background: "var(--background)", color: "var(--foreground)" }}
        >
          <NavBar />
          <main className="flex-1 px-6 py-10">{children}</main>
          <footer className="border-t border-white/10 py-8 text-center text-sm text-white/40">
            © SOPT Demoday
          </footer>
        </div>
      </body>
    </html>
  );
}
