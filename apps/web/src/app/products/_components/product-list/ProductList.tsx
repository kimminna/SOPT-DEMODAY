"use client";

import { useMemo, useState } from "react";
import type { Project } from "@repo/db";
import { TabBar } from "../tab-bar/TabBar";
import type { TabKey } from "../tab-bar/TabBar";
import { ProductCard } from "../product-card/ProductCard";

export interface ProductListProps {
  projects: Project[];
}

const trackToTab = (track: string | null): Exclude<TabKey, "all"> => {
  const t = (track ?? "").toLowerCase();
  if (["ios", "android", "app", "앱"].includes(t)) return "app";
  if (["web", "웹"].includes(t)) return "web";
  return "makers";
};

export const ProductList = ({ projects }: ProductListProps) => {
  const [tab, setTab] = useState<TabKey>("all");

  const visible = useMemo(
    () => (tab === "all" ? projects : projects.filter((p) => trackToTab(p.track) === tab)),
    [projects, tab],
  );

  return (
    <div>
      <TabBar value={tab} onChange={setTab} />
      <div className="px-5 pt-8 pb-10 md:px-10 md:pt-[30px]">
        {visible.length === 0 ? (
          <p className="py-16 text-center text-[16px] text-(--sds-color-web-gray400)">
            아직 등록된 프로젝트가 없어요.
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2">
            {visible.map((project) => (
              <li key={project.id}>
                <ProductCard project={project} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
