import { expect, test } from "@playwright/test";

/*
 * «Что мы делаем» — простой список на главной, без ссылок и без отдельных страниц услуг
 * (решение заказчика 29.11.2026). Старые адреса /services/* ведут к списку на главной.
 */

test("главная: шесть услуг списком, никуда не ведут", async ({ page }) => {
  await page.goto("/ru?quality=fallback");
  const items = page.locator("#services ol > li");
  await expect(items).toHaveCount(6);
  await expect(page.locator("#services ol a")).toHaveCount(0);
  for (const title of [
    "Конференция",
    "Тимбилдинг",
    "Свадьба и кудалык",
    "Аренда техники и фотобудка",
  ])
    await expect(items.getByRole("heading", { name: title, exact: true })).toBeVisible();
});

test("ссылок на страницы услуг нет нигде на главной", async ({ page }) => {
  await page.goto("/ru?quality=fallback");
  await expect(page.locator('a[href*="/services/"]')).toHaveCount(0);
});

for (const path of ["/ru/services/conference", "/en/services/catering"])
  test(`${path} → список услуг на главной`, async ({ request }) => {
    const r = await request.get(path, { maxRedirects: 0 });
    expect([307, 308]).toContain(r.status());
    expect(r.headers()["location"]).toMatch(/^\/(ru|en)#services$/);
  });
