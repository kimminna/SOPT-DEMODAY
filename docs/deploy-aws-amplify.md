# AWS Amplify 배포 + CI/CD

Next.js(App Router, SSR)를 **AWS Amplify Hosting**에 배포한다. Amplify가 git 연동 **CD**(푸시 시 자동 빌드/배포)를 담당하고, GitHub Actions(`.github/workflows/ci.yml`)가 **CI 품질 게이트**(typecheck·lint·build)를 담당한다.

**배포는 `release` 브랜치 기준이다.** `develop`은 통합 브랜치이고, 배포할 시점에 `develop` → `release`로 올리면(머지/푸시) Amplify가 `release`를 빌드·배포한다.

```
develop (통합)  ──merge──▶  release (배포 트리거)
   │                         │
   │                         ├─ Amplify: amplify.yml로 빌드 → SSR 호스팅   ← CD
   │                         │        ├─ RDS for PostgreSQL (DATABASE_URL)
   │                         │        └─ S3 (+ CloudFront)  (이미지)
   └─────────── GitHub Actions: typecheck / lint / build / e2e ───────────┘
                (develop·release 푸시 + PR에서 실행)                ← CI 게이트
```

로컬의 Docker(Postgres/S3Mock)는 **로컬 개발 전용**이고 프로덕션과 무관하다. 프로덕션에선 RDS와 S3로 대체된다.

## 사전 준비 (AWS 콘솔/CLI — 계정 필요)

### 1. RDS for PostgreSQL
- PostgreSQL 인스턴스 생성(가장 저렴: `db.t4g.micro`).
- **Amplify 빌드가 마이그레이션을 돌리려면 DB에 접근 가능해야 한다.** 가장 간단한 길은 퍼블릭 액세스 + 보안그룹에서 접근 허용(학습용). 운영이라면 VPC 연결 권장.
- 접속 문자열 확보: `postgresql://<user>:<pw>@<endpoint>:5432/<db>?schema=public`

### 2. S3 버킷 (이미지)
- 버킷 생성. 공개 읽기로 서빙하거나 CloudFront를 앞에 둔다.
- 앱은 S3 호환이므로 자격증명/엔드포인트만 바꾸면 된다(코드 변경 없음).
- 공개 URL 베이스 확보: `https://<bucket>.s3.<region>.amazonaws.com` 또는 CloudFront 도메인.

### 3. Amplify 앱 연결
- Amplify 콘솔 → **Host web app** → GitHub 레포 연결 → **배포 브랜치 `release`**.
  - (`develop`은 연결하지 않거나 별도 프리뷰로 둔다. 프로덕션 배포는 `release`에서만 일어난다.)
- 모노레포 감지: **app root = `apps/web`** 로 지정. 루트의 `amplify.yml`이 사용된다.
- Next.js SSR은 Amplify가 자동 감지(WEB_COMPUTE).
- 배포: `develop`에서 검증이 끝나면 `release`로 머지/푸시 → Amplify가 자동 빌드·배포.

### 4. Amplify 환경변수
콘솔 → App settings → Environment variables:

| 키 | 값 |
| --- | --- |
| `DATABASE_URL` | RDS 접속 문자열 |
| `S3_ENDPOINT` | `https://s3.<region>.amazonaws.com` |
| `S3_REGION` | 예: `ap-northeast-2` |
| `S3_ACCESS_KEY` / `S3_SECRET_KEY` | S3 쓰기용 IAM 키(시드/업로드 시) |
| `S3_BUCKET` | 버킷 이름 |
| `NEXT_PUBLIC_ASSET_BASE_URL` | `https://<bucket>.s3.<region>.amazonaws.com/<bucket>` 또는 CloudFront URL |

> `NEXT_PUBLIC_ASSET_BASE_URL`의 호스트는 `apps/web/next.config.ts`의 `images.remotePatterns`에
> 자동 반영된다(env 기반). 별도 수정 불필요.

## 빌드 파이프라인 (`amplify.yml`)

- `preBuild`: 워크스페이스 루트에서 `pnpm install` → `prisma generate` → `prisma migrate deploy`
- `build`: `pnpm --filter web build`
- 산출물: `apps/web/.next`

## 데이터 시드 (최초 1회, 선택)

프로덕션 DB/S3에 샘플 데이터가 필요하면 로컬에서 **프로덕션 env로** 시드를 돌린다:

```bash
DATABASE_URL=<RDS> S3_ENDPOINT=https://s3.<region>.amazonaws.com \
S3_REGION=<region> S3_ACCESS_KEY=... S3_SECRET_KEY=... S3_BUCKET=<bucket> \
NEXT_PUBLIC_ASSET_BASE_URL=<공개 URL> \
pnpm --filter @repo/db exec tsx prisma/seed.ts
```

실제 운영 데이터는 보통 어드민/수동 입력으로 채운다.

## 성능 (권장)

프로젝트 목록은 자주 바뀌지 않으므로, 배포 시 `apps/web/src/app/products/page.tsx`의
`export const dynamic = "force-dynamic"`를 **ISR**로 바꾸면 대부분의 요청이 캐시된 HTML로 나가 훨씬 빠르다:

```ts
export const revalidate = 60; // 60초마다 재생성
```

데이터 변경 시점을 알면 `revalidatePath`/`revalidateTag`로 온디맨드 무효화.

## 주의 (첫 배포 시 조정 가능)

- Amplify 모노레포 + pnpm 빌드는 환경에 따라 `amplify.yml`의 경로/설치 명령 조정이 필요할 수 있다. 첫 빌드 로그를 보고 맞춘다.
- `migrate deploy`가 실패하면 대개 RDS 접근(보안그룹/퍼블릭/VPC) 문제다.
- 빌드 환경 Node 버전이 22 이상인지 확인(Amplify 이미지 설정).
