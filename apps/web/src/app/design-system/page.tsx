import type { Metadata } from "next";
import { ColorSystem, TypoSystem } from "@repo/sds";
import { NavBar } from "@/components/layout/NavBar";
import { NAV_ITEMS } from "@/components/layout/navItems";

export const metadata: Metadata = {
  title: "Design System | SOPT 데모데이",
  description: "39기 PLAY SOPT 디자인 시스템 — Color & Typography",
};

export default function DesignSystemPage() {
  return (
    <>
      <NavBar items={NAV_ITEMS} />
      <div className="px-6 py-10" style={{ display: "flex", flexDirection: "column", gap: 40 }}>
      <section>
        <h1 className="text-3xl font-bold tracking-tight">Design System</h1>
        <p className="mt-2 text-white/60">
          Figma <code>demoday</code> 라이브러리에서 동기화되는 <code>@repo/sds</code> 토큰 미리보기.
        </p>
      </section>
        <ColorSystem />
        <TypoSystem />
      </div>
    </>
  );
}
