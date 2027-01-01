// next-env.d.ts는 gitignore 대상이라 CI 체크아웃에는 없다.
// SVG 정적 import 타입을 커밋된 선언으로 보장해 typecheck가 환경에 무관하게 동작하도록 한다.
declare module "*.svg" {
  import type { StaticImageData } from "next/image";
  const content: StaticImageData;
  export default content;
}
