import { expect, test } from "@playwright/test";

test("publishes identity and contact as static HTML", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Mukthanand Reddy Marri",
  );
  const contact = page.getByRole("link", { name: "Get in touch" });
  await expect(contact).toHaveAttribute("href", "#contact");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to introduction" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await page.keyboard.press("Tab");
  await expect(contact).toBeFocused();
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link", { name: "Résumé" })).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("connects hero actions and closing navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "My experience" }).click();
  await expect(page).toHaveURL(/#experience-title$/);
  await page.getByRole("link", { name: "Get in touch" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(
    page
      .getByRole("contentinfo")
      .getByRole("link", { name: "mukthanandreddy21@gmail.com" }),
  ).toHaveAttribute("href", "mailto:mukthanandreddy21@gmail.com");
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#top$/);
});

test("filters projects and updates the volunteer's roster", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("radio", { name: "AI & retrieval" }).check();
  await expect(
    page.getByRole("heading", { name: "Ask Your Corpus" }),
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: "Swecha eHRS" })).toBeHidden();
  await page.getByRole("radio", { name: "All projects" }).check();
  const roster = page.getByRole("list").filter({ hasText: "Doctor B" });
  await expect(
    roster.getByRole("listitem").filter({ hasText: "Doctor A" }),
  ).toBeVisible();
  await page.getByLabel("Ended", { exact: true }).check();
  await expect(
    roster.getByRole("listitem").filter({ hasText: "Doctor A" }),
  ).toBeHidden();
  await expect(
    roster.getByRole("listitem").filter({ hasText: "Doctor B" }),
  ).toBeVisible();
  await page.getByLabel("On duty", { exact: true }).check();
  await expect(
    roster.getByRole("listitem").filter({ hasText: "Doctor A" }),
  ).toBeVisible();
});
