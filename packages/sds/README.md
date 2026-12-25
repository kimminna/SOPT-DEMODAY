# @repo/sds — SOPT Design System

39기 PLAY SOPT 브랜딩 디자인 토큰 & 문서 컴포넌트. 원본은 Figma `demoday` 라이브러리.

## 사용

```ts
import { colors, typography, ColorSystem, TypoSystem } from "@repo/sds";

<p style={typography.head_sb_28}>제목</p>
<div style={{ background: colors.webMint }} />
```

CSS 변수/유틸 클래스가 필요하면 글로벌 CSS에서:

```css
@import "@repo/sds/styles/tokens.css";
/* var(--sds-color-web-mint), class="sds-type-head-sb-28" */
```

## 구조

```
tokens/tokens-studio.json  Tokens Studio export (디자이너가 push하는 원본)
tokens/figma.tokens.json   SSOT (W3C Design Tokens)
scripts/import-tokens-studio  tokens-studio.json → figma.tokens.json
scripts/build-tokens          figma.tokens.json → src/tokens/*.ts, src/styles/tokens.css
src/components                ColorSystem(6334-44), TypoSystem(6334-43)
```

`src/tokens/*.ts` 와 `src/styles/tokens.css` 는 **자동 생성물**이다. 직접 고치지 말고
`figma.tokens.json` 을 바꾼 뒤 `pnpm --filter @repo/sds generate` 를 실행한다.

## 명령

| 명령 | 설명 |
| --- | --- |
| `pnpm --filter @repo/sds import:tokens` | tokens-studio.json → SSOT |
| `pnpm --filter @repo/sds generate` | SSOT → 코드 재생성 |
| `pnpm --filter @repo/sds sync` | import + generate (자동화가 실행하는 조합) |

자동화 흐름은 [`docs/figma-token-sync.md`](../../docs/figma-token-sync.md) 참고.

## 폰트

- **Pretendard** (한글): 오픈소스. 앱에서 CDN으로 로드한다.
- **Gilroy** (영문): 상용 폰트라 저장소에 포함하지 않는다. 라이선스 확보 후
  self-host 하고, 없으면 토큰 스택의 폴백(Pretendard)으로 렌더된다.
