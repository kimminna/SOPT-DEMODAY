# 커밋 컨벤션

[Conventional Commits](https://www.conventionalcommits.org/) 기반. **타입은 영어, 설명은 한국어**로 작성한다.

## 형식

```
<type>(<scope>): <설명>
```

- `<type>` — 필수. 아래 목록 중 하나 (영어, 소문자)
- `(<scope>)` — 선택. 변경 범위 (예: `web`, `db`, `deps`)
- `<설명>` — 필수. **한국어**, 명령형 느낌으로 간결하게. 끝에 마침표 X, 72자 이내 권장

## 타입

| type | 설명 |
| --- | --- |
| `feat` | 새로운 기능 |
| `fix` | 버그 수정 |
| `docs` | 문서 변경 (README, 주석 등) |
| `style` | 코드 의미에 영향 없는 변경 (포맷, 세미콜론 등) |
| `refactor` | 기능 변화 없는 코드 구조 개선 |
| `perf` | 성능 개선 |
| `test` | 테스트 추가/수정 |
| `build` | 빌드 시스템·의존성 변경 (pnpm, turbo 등) |
| `ci` | CI 설정 변경 |
| `chore` | 그 외 잡무 (설정, 스크립트 등) |
| `revert` | 이전 커밋 되돌리기 |

## 예시

```
feat: 프로젝트 목록 페이지 추가
fix: 상세 페이지 썸네일이 안 보이는 문제 수정
feat(web): 프로젝트 카드에 호버 효과 추가
chore(db): Project 스키마에 track 필드 추가
docs: 로컬 실행 가이드 README에 작성
refactor(web): ProjectCard를 서버 컴포넌트로 분리
```

## 바디 / 푸터 (선택)

본문이 필요하면 제목 아래 한 줄 비우고 **무엇을/왜** 바꿨는지 한국어로 적는다.

```
feat(web): 프로젝트 필터링 추가

기수/트랙별로 프로젝트를 걸러볼 수 있게 쿼리 파라미터 기반 필터를 추가했다.

Closes #12
```

## 적용

이 레포는 커밋 템플릿과 검증 훅이 포함돼 있다. 아래 한 번만 실행하면 활성화된다
(README의 안내 참고):

```bash
git config commit.template .gitmessage
git config core.hooksPath .githooks
```

- 템플릿: 커밋 시 에디터에 형식 가이드가 자동으로 뜬다
- 훅: 형식에 맞지 않는 메시지는 커밋이 거부된다 (`.githooks/commit-msg`)
