import { PrismaClient } from "@prisma/client";

// 개발 중 HMR로 PrismaClient가 중복 생성되는 것을 막기 위한 싱글턴.
const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export type { Project } from "@prisma/client";

/** 전시용 프로젝트 전체를 노출 순서대로 조회한다. */
export function getProjects() {
  return prisma.project.findMany({
    orderBy: [{ order: "asc" }, { createdAt: "asc" }],
  });
}

/** 단일 프로젝트를 id로 조회한다. 없으면 null. */
export function getProjectById(id: string) {
  return prisma.project.findUnique({ where: { id } });
}
