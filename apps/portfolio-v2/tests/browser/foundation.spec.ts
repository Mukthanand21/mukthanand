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

test("opens and closes internship details with the keyboard", async ({
  page,
}) => {
  await page.goto("/");
  const cover = page.locator(".experience summary");
  const notes = page.getByText("Viswam AI, IIIT Hyderabad", { exact: true });
  await expect(notes).toBeHidden();
  await cover.focus();
  await page.keyboard.press("Enter");
  await expect(notes).toBeVisible();
  await page.keyboard.press("Space");
  await expect(notes).toBeHidden();
});

test("follows a project shortcut and updates the volunteer's roster", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Swecha eHRS ↓" }).click();
  await expect(page).toHaveURL(/#swecha-ehrs$/);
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
