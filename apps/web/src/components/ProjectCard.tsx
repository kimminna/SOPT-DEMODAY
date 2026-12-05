import Image from "next/image";
import Link from "next/link";
import type { Project } from "@repo/db";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.id}`}
      className="group block overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition hover:border-white/25 hover:bg-white/[0.04]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-white/5">
        <Image
          src={project.thumbnailUrl}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-105"
        />
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center gap-2 text-xs text-white/50">
          {project.track && (
            <span className="rounded-full bg-indigo-500/15 px-2 py-0.5 text-indigo-300">
              {project.track}
            </span>
          )}
          {project.generation != null && <span>{project.generation}기</span>}
        </div>
        <h2 className="text-base font-semibold">{project.title}</h2>
        <p className="mt-1 line-clamp-2 text-sm text-white/60">{project.summary}</p>
        <p className="mt-3 text-xs text-white/40">{project.teamName}</p>
      </div>
    </Link>
  );
}
