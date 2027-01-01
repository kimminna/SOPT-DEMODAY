import { expect, test } from "@playwright/test";

// 시드된 데이터(프로젝트 4개)가 있다는 전제. CI는 실행 전 seed를 돌린다.

test("홈: 프로젝트 카드 목록이 SSR로 보인다", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "프로젝트", level: 1 })).toBeVisible();

  const cards = page.locator("main ul > li");
  await expect(cards.first()).toBeVisible();

  // 썸네일 이미지가 next/image로 렌더되는지
  await expect(cards.first().locator("img").first()).toHaveAttribute(
    "src",
    /\/_next\/image/,
  );
});
