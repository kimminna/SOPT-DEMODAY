# SOPT 데모데이

데모데이 프로젝트들을 사진·정보로 전시하는 웹사이트.

**스택**: pnpm + Turborepo 모노레포 · Next.js(App Router) + Tailwind v4 · Prisma + Postgres · S3 호환 오브젝트 스토리지. 데이터는 서버 컴포넌트에서 직접 조회하는 **SSR**.

## 빠른 시작

```bash
docker compose up -d        # Postgres + S3(스토리지)
cp .env.example .env        # 기본값 그대로 동작
pnpm install
pnpm db:migrate             # 최초 1회 (이름: init)
pnpm db:seed                # 샘플 프로젝트 + 이미지
pnpm dev                    # http://localhost:3000
```

## 구조

```
apps/web        Next.js (App Router) + Tailwind
packages/db     Prisma schema · client · 조회 함수 · seed (데이터 레이어)
```

모든 DB 접근은 `packages/db`를 거친다. 서버 컴포넌트가 이 함수를 직접 호출해 SSR 한다.
별도 백엔드가 필요해지면 `apps/api`를 추가하고 `apps/web/next.config.ts`의 `rewrites`로 프록시한다.

## 스크립트

| 명령 | 설명 |
| --- | --- |
| `pnpm dev` / `build` / `lint` / `typecheck` | 개발 / 빌드 / 린트 / 타입체크 |
| `pnpm db:migrate` / `db:seed` / `db:studio` | 마이그레이션 / 시드 / Prisma Studio |

## 규칙

- 커밋 컨벤션: [`docs/commit-convention.md`](docs/commit-convention.md) — 최초 1회 활성화
  ```bash
  git config commit.template .gitmessage
  git config core.hooksPath .githooks
  ```
- 에이전트/기여 가이드: [`AGENTS.md`](AGENTS.md)

## 배포

로컬 우선. 클라우드 이전 시 `DATABASE_URL`(→ Neon 등), `S3_*`/`NEXT_PUBLIC_ASSET_BASE_URL`(→ S3/R2/Blob)만 교체.
