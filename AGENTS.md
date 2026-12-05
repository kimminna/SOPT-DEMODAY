# AGENTS.md

이 레포에서 코딩 에이전트(및 사람)가 따라야 할 작업 규칙.

## 프로젝트 개요

데모데이 프로젝트 전시 웹사이트. pnpm + Turborepo 모노레포.

- `apps/web` — Next.js(App Router) + Tailwind v4. 모든 데이터는 **서버 컴포넌트 SSR**.
- `packages/db` — Prisma + Postgres. **모든 DB 접근의 단일 통로.**

## 아키텍처 원칙

- **데이터는 `packages/db`를 통해서만.** 서버 컴포넌트가 `getProjects`/`getProjectById` 같은 함수를 직접 import 해 SSR 한다. 내 프론트를 위한 내부 HTTP API는 두지 않는다(오버헤드만 추가됨).
- **`"use client"` 최소화.** 목록/상세는 서버 컴포넌트 유지. 인터랙션이 필요한 조각만 클라이언트 컴포넌트로 분리한다.
- **이미지**는 오브젝트 스토리지에 저장하고 `next/image`로 렌더한다. 스토리지 호스트는 `next.config.ts`의 `images.remotePatterns`에 등록한다.
- **비밀값은 루트 `.env`**(gitignore). 레포엔 `.env.example`만. db 스크립트와 web은 `dotenv -e ../../.env`로 루트 env를 읽는다.
- 별도 백엔드가 필요해지면 `apps/api`를 추가하고 `next.config.ts`의 `rewrites`로 프록시한다(구조는 열려 있음).

## 명령어

```bash
pnpm dev          # web 개발 서버 (turbo)
pnpm build        # 전체 빌드
pnpm lint         # 전체 린트
pnpm typecheck    # 전체 타입체크
pnpm db:migrate   # Prisma 마이그레이션 (dev)
pnpm db:seed      # 시드 데이터
pnpm db:studio    # Prisma Studio
```

로컬 인프라는 `docker compose up -d`(Postgres + S3Mock).

## 코드 스타일

- **TypeScript strict.** `any` 지양, 공용 타입은 `@repo/db`에서 가져온다(Prisma 생성 타입 활용).
- 들여쓰기·포맷은 주변 코드를 따른다. import 순서/정렬은 ESLint 설정을 따른다.
- 컴포넌트는 서버 우선. 파일명/네이밍은 기존 패턴(`ProjectCard.tsx` 등)을 따른다.

## 변경 후 체크리스트

작업을 마치기 전에 반드시:

```bash
pnpm typecheck && pnpm lint && pnpm build
```

- DB/런타임에 영향 있는 변경은 실제로 돌려서 확인한다: `pnpm dev` 후 해당 화면을 띄워 동작 검증(단순 타입/빌드 통과로 끝내지 말 것).
- 스키마를 바꾸면 `pnpm db:migrate`로 마이그레이션을 생성하고, 필요 시 `seed.ts`도 갱신한다.

## 커밋

- Conventional Commits + 한국어 설명. 규칙: `docs/commit-convention.md`.
- 예: `feat: 프로젝트 필터 추가`, `fix: 썸네일 로딩 오류 수정`.
- 커밋/푸시는 사용자가 요청할 때만. 기본 브랜치에서 작업 중이면 먼저 브랜치를 판다.
