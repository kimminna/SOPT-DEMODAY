import Image from "next/image";
import type { Project } from "@repo/db";
import { Tag } from "./Tag";

export interface ProductCardProps {
  project: Pick<Project, "id" | "teamName" | "track" | "summary" | "thumbnailUrl">;
}

export const ProductCard = ({ project }: ProductCardProps) => {
  return (
    <article className="flex w-full flex-col gap-4">
      <div className="relative aspect-[332/187] w-full overflow-hidden rounded-[10px] bg-(--sds-color-web-gray700)">
        <Image
          src={project.thumbnailUrl}
          alt={project.teamName}
          fill
          sizes="(max-width: 768px) 100vw, 332px"
          className="object-cover"
        />
      </div>
      <div className="flex w-full flex-col gap-2">
        <div className="flex items-center gap-2">
          <span className="sds-type-title-eb-18-en text-(--sds-color-web-white)">
            {project.teamName}
          </span>
          {project.track && <Tag>{project.track}</Tag>}
        </div>
        <p className="w-full text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-(--sds-color-web-gray300)">
          {project.summary}
        </p>
      </div>
    </article>
  );
};
