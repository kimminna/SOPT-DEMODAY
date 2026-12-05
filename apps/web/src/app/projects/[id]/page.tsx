import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectById } from "@repo/db";

// ISR: 60초마다 재생성.
export const revalidate = 60;

export default async function ProjectDetailPage({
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
    <article>
      <Link href="/" className="text-sm text-white/50 transition hover:text-white">
        ← 목록으로
      </Link>

      <header className="mt-6">
        <div className="mb-3 flex items-center gap-2 text-sm text-white/50">
          {project.track && (
            <span className="rounded-full bg-indigo-500/15 px-2.5 py-0.5 text-indigo-300">
              {project.track}
            </span>
          )}
          {project.generation != null && <span>{project.generation}기</span>}
          <span>· {project.teamName}</span>
        </div>
        <h1 className="text-3xl font-bold tracking-tight">{project.title}</h1>
        <p className="mt-2 text-lg text-white/70">{project.summary}</p>

        {(project.demoUrl || project.githubUrl) && (
          <div className="mt-5 flex gap-3">
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-indigo-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-indigo-400"
              >
                데모 보기
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-white/15 px-4 py-2 text-sm font-medium transition hover:bg-white/5"
              >
                GitHub
              </a>
            )}
          </div>
        )}
      </header>

      <div className="relative mt-8 aspect-[3/2] overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <Image
          src={project.thumbnailUrl}
          alt={project.title}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="object-cover"
        />
      </div>

      <section className="mt-8 max-w-3xl">
        <h2 className="text-lg font-semibold">소개</h2>
        <p className="mt-3 whitespace-pre-line leading-relaxed text-white/75">
          {project.description}
        </p>
      </section>

      {project.imageUrls.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-4 text-lg font-semibold">갤러리</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.imageUrls.map((url, i) => (
              <div
                key={url}
                className="relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-white/5"
              >
                <Image
                  src={url}
                  alt={`${project.title} 이미지 ${i + 1}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 480px"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
