# 디자이너용 — 토큰 바꾸면 할 일

SOPT 디자인 시스템(색상·타이포)을 Figma에서 바꿨을 때, 코드에 반영하는 방법.

## 평소 (토큰 수정할 때) — 3단계

1. **Figma에서 토큰 수정** (변수/스타일 또는 Tokens Studio 안에서 직접)
2. **Tokens Studio 플러그인** 열기 → 하단 **Push to GitHub** 클릭
   - 커밋 메시지 간단히 (예: "민트 컬러 수정") → Push
3. 끝! 이후는 자동.

Push하면 GitHub에 **PR(변경 요청)이 자동 생성**되고, 개발자가 확인 후 머지하면
실제 코드(`@repo/sds` 토큰)에 반영된다.

> 디자이너는 **"수정 → Push"** 까지만. 코드 반영은 개발자가 PR 머지로 처리.

## 주의

- **Push를 꼭 눌러야** 반영됨. (Figma 저장만으로는 안 됨)
- Push 시 **Pull 먼저 하라**고 뜨면 → Pull 누르고 다시 Push.
- 토큰이 실제로 안 바뀌었으면 PR도 안 생김. (빈 PR 걱정 없음)

## 처음 연결할 때 (1회)

Tokens Studio 플러그인 → **Settings → Sync providers → Add new → GitHub**

| 칸 | 값 |
| --- | --- |
| Name | 아무거나 (예: `sopt-demoday`) |
| Personal Access Token | GitHub PAT (Contents: Read and write 권한) |
| Repository | `kimminna/SOPT-DEMODAY` |
| Branch | `design-tokens` |
| File Path | `packages/sds/tokens/tokens-studio.json` |
| Base URL | **비워두기** |

- **GitHub PAT**: GitHub → Settings → Developer settings → Fine-grained tokens →
  Generate new token → Repository `SOPT-DEMODAY` → Permissions에서 **Contents: Read and write**.
- 붙여넣을 때 앞뒤 공백/한글이 섞이면 에러(`non ISO-8859-1`)가 나니, **복사 버튼으로** 깔끔히 복사.

저장 후 **Pull** 한 번 하면 기존 토큰이 플러그인에 로드된다.

---

동작 원리(개발자용)는 [`figma-token-sync.md`](./figma-token-sync.md) 참고.
