import { expect, test } from "@playwright/test";

test("shows the reviewed terminology across project details", async ({
  page,
}) => {
  await page.goto("/projects/ask-your-corpus/");
  await expect(page.locator(".architecture")).toContainText(
    "Bring Your Own Key (BYOK)",
  );

  await page.goto("/projects/swecha-ehrs/");
  await expect(page.locator(".technology-list")).toContainText("Vitest");
  await expect(page.locator(".technology-list")).toContainText(
    "React Testing Library",
  );

  await page.goto("/projects/mediflow-ai/");
  await expect(
    page.getByRole("heading", { name: "Implementation History" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Engineering decisions" }),
  ).toHaveCount(0);

  await page.goto("/projects/faqsense/");
  await expect(
    page.getByRole("heading", { name: "Demo", exact: true }),
  ).toBeVisible();
});
