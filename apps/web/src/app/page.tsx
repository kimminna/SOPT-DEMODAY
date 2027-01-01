import { NavBar } from "@/components/layout/NavBar";
import { NAV_ITEMS } from "@/components/layout/navItems";

// 메인(홈) 페이지는 별도 디자인 예정. 현재는 플레이스홀더.
export default function HomePage() {
  return (
    <>
      <NavBar items={NAV_ITEMS} />
      <div className="flex flex-1 flex-col items-center justify-center px-5 py-24 text-center md:px-10">
        <h1 className="sds-type-display-eb-28-en text-(--sds-color-web-white)">
          PLAY SOPT
        </h1>
        <p className="mt-3 text-[16px] text-(--sds-color-web-gray400)">
          메인 페이지는 준비 중입니다.
        </p>
      </div>
    </>
  );
}
