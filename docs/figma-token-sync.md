# Figma → 디자인 토큰 자동 동기화 계획

Figma `demoday` 라이브러리(39기 PLAY SOPT)가 바뀌면 `@repo/sds` 토큰을 갱신하고
기준 브랜치(`main`)에 MR(PR)을 자동으로 올리는 파이프라인이다.

> Figma Variables REST API는 **Enterprise 플랜 전용**(`file_variables:read`)이라, 본
> 저장소는 플랜 제약이 없는 **Tokens Studio export 방식(A안)**을 채택한다.

## 데이터 흐름

```
Figma (demoday)
   │  Tokens Studio 플러그인으로 export + GitHub sync
   ▼
tokens/tokens-studio.json            (디자이너가 push하는 원본 export)
   │  import-tokens-studio.mjs
   ▼
tokens/figma.tokens.json             (SSOT, W3C Design Tokens)
   │  build-tokens.mjs
   ▼
src/tokens/*.ts · src/styles/tokens.css   (코드 산출물)
   │  create-pull-request
   ▼
main 으로 자동 PR
```

- `tokens-studio.json`: Tokens Studio가 쓰는 **원본 export**. 사람이 직접 고치지 않는다.
- `figma.tokens.json`: 정규화된 **SSOT**. importer가 생성한다.
- `.ts` / `.css`: SSOT에서 생성되는 **코드 산출물**. 리뷰는 SSOT diff만 보면 된다.

## 설정 (디자이너)

1. Figma에서 **Tokens Studio** 플러그인 설치 후 `demoday` 변수/스타일을 토큰으로 가져온다.
2. 플러그인 **Settings → Sync → GitHub** 연결:
   - Repo: `kimminna/SOPT-DEMODAY`
   - Branch: `design-tokens`
   - File path: `packages/sds/tokens/tokens-studio.json`
3. 토큰을 수정하고 **Push to GitHub** → `design-tokens` 브랜치에 export가 올라간다.

## 트리거 (`.github/workflows/design-tokens-sync.yml`)

| 방식 | 설명 |
| --- | --- |
| `push` (design-tokens 브랜치, tokens-studio.json 변경) | Tokens Studio가 push하면 즉시 반영 — **주 경로** |
| `workflow_dispatch` | 수동 실행 (Actions 탭) |
| `schedule` (매일 01:00 UTC) | 안전망 |

워크플로는 `pnpm --filter @repo/sds sync`(import → build)를 실행하고, 변경이 있으면
`create-pull-request`로 `main`에 PR을 연다. **별도 시크릿이 필요 없다**(GITHUB_TOKEN만 사용).

## 로컬에서 수동 실행

```bash
# tokens-studio.json 을 갱신한 뒤
pnpm --filter @repo/sds sync   # import + build
```

## 안전장치

- 변환 결과가 기존과 같으면 파일을 쓰지 않아 **빈 PR이 생기지 않는다.**
- PR 브랜치 `chore/design-tokens-sync` 고정 → 연속 변경 시 같은 PR이 갱신된다.
- CI(`ci.yml`)의 typecheck/build가 PR에서 함께 돌아 토큰 변경이 앱을 깨지 않는지 검증한다.

## 참고: Enterprise라면 Variables API 직결도 가능

플랜이 Enterprise로 바뀌면 `file_variables:read` 스코프 토큰으로 `GET
/v1/files/{key}/variables/local` 를 직접 호출해 `tokens-studio.json` 단계를 생략할 수
있다. 그 경우 importer를 Variables API fetch 스크립트로 교체하면 나머지 파이프라인
(SSOT → build → PR)은 그대로 재사용된다.
