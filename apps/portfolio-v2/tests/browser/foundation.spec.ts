import { expect, test } from "@playwright/test";

test("publishes identity and contact as static HTML", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Mukthanand Reddy Marri",
  );
  const contact = page.getByRole("link", { name: "Get in touch" });
  await expect(contact).toHaveAttribute(
    "href",
    "mailto:mukthanandreddy21@gmail.com",
  );
  await page.keyboard.press("Tab");
  await expect(contact).toBeFocused();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});
