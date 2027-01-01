import Image from "next/image";
import { notFound } from "next/navigation";
import { getProjectById } from "@repo/db";
import { NavBar } from "@/components/layout/NavBar";
import { NAV_ITEMS } from "@/components/layout/navItems";
import { Tag } from "../_components/product-card/Tag";
import { MemberList } from "./_components/member-list/MemberList";
import { ShareAction } from "./_components/share-action/ShareAction";

export const revalidate = 60;

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <>
      <NavBar items={NAV_ITEMS} back={{ href: "/products", title: project.teamName }} />

      <article className="flex flex-col gap-6 px-5 pt-[30px] pb-10 md:px-10">
        <div className="relative aspect-[688/452] w-full overflow-hidden rounded-[10px] bg-(--sds-color-web-gray700)">
          <Image
            src={project.thumbnailUrl}
            alt={project.teamName}
            fill
            sizes="(max-width: 768px) 100vw, 688px"
            priority
            className="object-cover"
          />
        </div>

        <header className="flex flex-col gap-3">
          <div className="relative size-[72px] overflow-hidden rounded-[10px] bg-(--sds-color-web-gray700)">
            <Image
              src={project.thumbnailUrl}
              alt=""
              fill
              sizes="72px"
              aria-hidden
              className="object-cover"
            />
          </div>
          <h1 className="sds-type-display-eb-28-en text-(--sds-color-web-white)">
            {project.teamName}
          </h1>
          <div className="flex flex-wrap items-center gap-2">
            {project.track && <Tag>{project.track}</Tag>}
            {project.generation != null && <Tag>{project.generation}기</Tag>}
          </div>
          <p className="text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-(--sds-color-web-gray300)">
            {project.summary}
          </p>
        </header>

        <MemberList />

        <section className="flex flex-col gap-4">
          <p className="whitespace-pre-line text-[16px] font-normal leading-[1.6] tracking-[-0.02em] text-(--sds-color-web-gray200)">
            {project.description}
          </p>
          {project.imageUrls.map((url, i) => (
            <div
              key={url}
              className="relative aspect-[688/452] w-full overflow-hidden rounded-[10px] bg-(--sds-color-web-gray700)"
            >
              <Image
                src={url}
                alt={`${project.teamName} 이미지 ${i + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 688px"
                className="object-cover"
              />
            </div>
          ))}
        </section>

        <div className="flex justify-center pt-4">
          <ShareAction title={`${project.teamName} · SOPT 데모데이`} />
        </div>
      </article>
    </>
  );
}
