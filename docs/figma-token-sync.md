# Figma → 디자인 토큰 자동 동기화 계획

Figma `demoday` 라이브러리(39기 PLAY SOPT)가 바뀌면 `@repo/sds`의 토큰을 자동으로
업데이트하고, 기준 브랜치(`main`)에 MR(PR)을 올리는 파이프라인이다.

## 데이터 흐름

```
Figma (demoday 라이브러리)
   │  Variables REST API / Text Styles
   ▼
sync-figma-tokens.mjs ──▶ tokens/figma.tokens.json   (SSOT, W3C Design Tokens)
   │
   ▼
build-tokens.mjs ──▶ src/tokens/*.ts · src/styles/tokens.css   (코드 산출물)
   │
   ▼
create-pull-request ──▶ main 으로 자동 PR
```

- **SSOT**: `packages/sds/tokens/figma.tokens.json`. Figma가 유일한 진실의 원천이고, 이
  파일은 사람이 직접 수정하지 않는다.
- **코드 산출물**: `.ts`(타입 안전 토큰)와 `.css`(CSS 변수 + 타이포 유틸)는 항상 SSOT에서
  생성된다. 리뷰어는 PR에서 `figma.tokens.json` diff만 보면 변경 내용을 파악할 수 있다.

## 트리거 방식 (3가지, 병행 가능)

워크플로: `.github/workflows/figma-tokens-sync.yml`

1. **수동** (`workflow_dispatch`) — 필요할 때 즉시 실행. 초기 검증용으로 가장 먼저 쓴다.
2. **주기 실행** (`schedule`, 매일 01:00 UTC) — 웹훅을 못 받아도 하루 한 번은 맞춰진다.
   가장 단순하고 권한도 적게 든다. **1차 권장안.**
3. **Figma 웹훅** (`repository_dispatch`) — 디자이너가 라이브러리를 Publish하는 순간
   반영. 가장 빠르지만 웹훅 수신 엔드포인트가 추가로 필요하다. **2차 확장안.**

세 방식 모두 같은 job을 실행하므로, 처음에는 수동+주기로 시작하고 이후 웹훅을 붙이면 된다.

## 필요한 설정

| 항목 | 값 | 비고 |
| --- | --- | --- |
| `secrets.FIGMA_TOKEN` | Figma PAT | `file_variables:read` 스코프. Variables API는 **Enterprise 플랜** 필요 |
| `secrets.GITHUB_TOKEN` | 기본 제공 | PR 생성용. `permissions: pull-requests: write` 이미 지정 |

> Variables REST API를 못 쓰는 플랜이면: (a) 색상을 **Color Styles**로 관리하고
> `/v1/files/{key}/styles` + 노드 조회로 추출하거나, (b) Figma 플러그인
> (Tokens Studio 등)으로 토큰 JSON을 export해 커밋하는 방식으로 대체한다. 이때
> `sync-figma-tokens.mjs`의 `fetchColors`만 교체하면 나머지 파이프라인은 그대로 쓴다.

## 웹훅(즉시 반영) 연결 방법

1. Figma REST `POST /v2/webhooks` 로 `LIBRARY_PUBLISH` 이벤트 구독, endpoint는
   GitHub `repository_dispatch` 를 호출하는 작은 함수(예: Vercel Function)로 둔다.
2. 그 함수가 아래를 호출:
   ```
   POST https://api.github.com/repos/<org>/<repo>/dispatches
   { "event_type": "figma-library-publish" }
   ```
3. 워크플로의 `repository_dispatch: types: [figma-library-publish]` 가 받아 실행된다.

## 충돌/안전장치

- 동기화 결과가 기존과 동일하면 스크립트가 파일을 쓰지 않아 **빈 PR이 생기지 않는다.**
- PR 브랜치는 `feature/figma-tokens-sync` 고정 → 연속 변경 시 같은 PR이 갱신된다.
- 생성된 `.ts/.css`는 커밋에 포함되지만 리뷰는 SSOT diff 위주로 한다.
- CI(`ci.yml`)의 typecheck/build가 PR에서 함께 돌아 토큰 변경이 앱을 깨지 않는지 검증한다.
