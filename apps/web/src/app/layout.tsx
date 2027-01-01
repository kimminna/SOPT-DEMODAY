import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { NavBar } from "@/components/layout/NavBar";
import type { NavItem } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";

const pretendard = localFont({
  src: "../fonts/PretendardVariable.woff2",
  variable: "--font-pretendard",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "SOPT 데모데이",
  description: "SOPT 데모데이 프로젝트 전시",
};

const NAV_ITEMS: NavItem[] = [
  { label: "홈", href: "/" },
  { label: "프로덕트 소개", href: "/product" },
  { label: "공식 홈페이지", href: "https://sopt.org", external: true },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className={pretendard.variable}>
      <body className="antialiased">
        <div
          className="mx-auto flex min-h-screen max-w-3xl flex-col"
          style={{
            background: "var(--sds-color-web-black)",
            color: "var(--foreground)",
          }}
        >
          <NavBar items={NAV_ITEMS} />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
