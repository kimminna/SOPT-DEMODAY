import { getProjects } from "@repo/db";
import { ProjectCard } from "@/components/ProjectCard";

// ISR: 60초마다 재생성. 대부분의 요청은 캐시된 HTML로 응답한다.
// 데이터 갱신 시점을 알면 revalidatePath("/")로 즉시 무효화할 수 있다.
export const revalidate = 60;

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div>
      <section className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">프로젝트</h1>
        <p className="mt-2 text-white/60">
          SOPT 데모데이에서 선보인 프로젝트들을 만나보세요.
        </p>
      </section>

      {projects.length === 0 ? (
        <p className="rounded-xl border border-white/10 bg-white/[0.02] p-10 text-center text-white/50">
          아직 등록된 프로젝트가 없습니다. <code>pnpm db:seed</code>로 샘플
          데이터를 넣어보세요.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
