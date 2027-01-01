"use client";

import { useRef, useState } from "react";

export type TabKey = "all" | "app" | "web" | "makers";

export interface TabBarProps {
  value?: TabKey;
  onChange?: (key: TabKey) => void;
}

type Tab = { key: TabKey; label: string };

const TABS: Tab[] = [
  { key: "all", label: "전체" },
  { key: "app", label: "앱" },
  { key: "web", label: "웹" },
  { key: "makers", label: "메이커스" },
];

export const TabBar = ({ value, onChange }: TabBarProps) => {
  const [internal, setInternal] = useState<TabKey>(TABS[0]!.key);
  const selected = value ?? internal;
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (key: TabKey) => {
    if (value === undefined) setInternal(key);
    onChange?.(key);
  };

  const move = (to: number) => {
    const n = (to + TABS.length) % TABS.length;
    select(TABS[n]!.key);
    refs.current[n]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const i = TABS.findIndex((t) => t.key === selected);
    if (e.key === "ArrowRight") move(i + 1);
    else if (e.key === "ArrowLeft") move(i - 1);
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(TABS.length - 1);
    else return;
    e.preventDefault();
  };

  return (
    <div
      role="tablist"
      aria-label="프로젝트 파트"
      onKeyDown={onKeyDown}
      className="sticky top-16 z-40 flex w-full gap-6 px-5 md:px-10"
      style={{ backgroundColor: "var(--sds-color-web-black)" }}
    >
      {TABS.map((tab, i) => {
        const active = selected === tab.key;
        return (
          <button
            key={tab.key}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => select(tab.key)}
            className="flex h-12 cursor-pointer items-center justify-center text-[16px] font-semibold leading-[1.5] tracking-[-0.02em] whitespace-nowrap focus-visible:[outline:2px_solid_var(--sds-color-web-mint)] focus-visible:[outline-offset:-2px]"
            style={{
              borderBottom: `2px solid ${active ? "var(--sds-color-web-mint)" : "transparent"}`,
              color: active ? "var(--sds-color-web-mint)" : "var(--sds-color-web-gray400)",
            }}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
