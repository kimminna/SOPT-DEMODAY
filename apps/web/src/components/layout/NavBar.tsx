"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import demodayLogo from "@repo/sds/assets/navbar/demoday-logo.svg";
import icMenu from "@repo/sds/assets/navbar/ic-menu.svg";
import icClose from "@repo/sds/assets/navbar/ic-close.svg";
import icLink from "@repo/sds/assets/navbar/ic-link.svg";
import icBack from "@repo/sds/assets/navbar/ic-back.svg";

export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface NavBarProps {
  items: NavItem[];
  /** 지정 시 로고 대신 뒤로가기 + 제목을 표시한다(상세 페이지). */
  back?: { href: string; title: string };
}

const focusRing =
  "rounded-md focus-visible:[outline:2px_solid_var(--sds-color-web-mint)] focus-visible:[outline-offset:2px]";

const label16 =
  "font-semibold text-[16px] leading-[1.5] tracking-[-0.02em] whitespace-nowrap";

const isActive = (pathname: string, item: NavItem) => {
  if (item.external) return false;
  return item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
};

const NavLabel = ({ item, active }: { item: NavItem; active: boolean }) => (
  <span
    className={label16}
    style={{
      color: active ? "var(--sds-color-web-mint)" : "var(--sds-color-web-gray300)",
    }}
  >
    {item.label}
  </span>
);

const ItemLink = ({
  item,
  active,
  className,
  onClick,
}: {
  item: NavItem;
  active: boolean;
  className?: string;
  onClick?: () => void;
}) => {
  const content = (
    <>
      <NavLabel item={item} active={active} />
      {item.external && (
        <>
          <Image src={icLink} alt="" width={16} height={16} aria-hidden />
          <span className="sr-only">(새 창에서 열림)</span>
        </>
      )}
    </>
  );
  const cls = `${className ?? ""} cursor-pointer ${focusRing}`;

  if (item.external) {
    return (
      <a href={item.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={onClick}>
        {content}
      </a>
    );
  }
  return (
    <Link href={item.href} className={cls} onClick={onClick} aria-current={active ? "page" : undefined}>
      {content}
    </Link>
  );
};

export const NavBar = ({ items, back }: NavBarProps) => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{ backgroundColor: "var(--sds-color-web-black)" }}
    >
      <div className="flex h-16 items-center justify-between pl-5 pr-2.5 md:pl-10 md:pr-7.5">
        {back ? (
          <div className="flex items-center gap-1">
            <Link
              href={back.href}
              aria-label="뒤로 가기"
              onClick={() => setOpen(false)}
              className={`inline-flex cursor-pointer ${focusRing}`}
            >
              <Image src={icBack} alt="" width={24} height={24} aria-hidden />
            </Link>
            <span className="sds-type-display-eb-22-en text-(--sds-color-web-white)">
              {back.title}
            </span>
          </div>
        ) : (
          <Link
            href="/"
            aria-label="SOPT 데모데이 홈"
            onClick={() => setOpen(false)}
            className={`inline-flex cursor-pointer ${focusRing}`}
          >
            <Image src={demodayLogo} alt="SOPT 데모데이" width={61} height={28} priority />
          </Link>
        )}

        <nav className="hidden items-center gap-1 md:flex" aria-label="주요">
          {items.map((item) => (
            <ItemLink
              key={item.label}
              item={item}
              active={isActive(pathname, item)}
              className="flex h-10 items-center justify-center gap-1 px-2.5"
            />
          ))}
        </nav>

        <button
          type="button"
          className={`flex size-11 cursor-pointer items-center justify-center md:hidden ${focusRing}`}
          aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={open}
          aria-controls="navbar-mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <Image src={open ? icClose : icMenu} alt="" width={24} height={24} aria-hidden />
        </button>
      </div>

      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-out md:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <nav id="navbar-mobile-menu" aria-label="모바일" className="overflow-hidden" inert={!open}>
          <div className="flex flex-col gap-0.5 py-2">
            {items.map((item) => (
              <ItemLink
                key={item.label}
                item={item}
                active={isActive(pathname, item)}
                className="flex h-13 items-center gap-2.5 px-5"
                onClick={() => setOpen(false)}
              />
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
};
