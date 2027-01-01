import { expect, test } from "@playwright/test";

// 시드된 데이터(프로젝트 4개)가 있다는 전제. CI는 실행 전 seed를 돌린다.

test("프로덕트 소개: 카드 목록이 SSR로 보인다", async ({ page }) => {
  await page.goto("/products");
  await expect(page.getByRole("heading", { name: "프로젝트", level: 1 })).toBeVisible();

  const cards = page.locator('a[href^="/products/"]');
  await expect(cards.first()).toBeVisible();

  // 썸네일 이미지가 next/image로 렌더되는지
  await expect(cards.first().locator("img").first()).toHaveAttribute(
    "src",
    /\/_next\/image/,
  );
});

test("상세: 카드 클릭 시 상세 페이지로 이동한다", async ({ page }) => {
  await page.goto("/products");
  await page.locator('a[href^="/products/"]').first().click();

  await expect(page).toHaveURL(/\/products\/.+/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("button", { name: "공유하기" })).toBeVisible();
});

test("없는 프로젝트는 404를 반환한다", async ({ page }) => {
  const res = await page.goto("/products/does-not-exist");
  expect(res?.status()).toBe(404);
});
