import { expect, test } from "@playwright/test";

test.use({ javaScriptEnabled: true });
test("shows three mobile projects and keeps the disclosure after the visible cards", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 780 });
  await page.goto("/#selected-work");
  const gallery = page.locator("#other-projects");
  const titles = gallery.getByRole("heading", { level: 3 });
  const button = gallery.getByRole("button", { name: /^Show .*projects$/ });
  await expect(titles).toHaveText([
    "Ask Your Corpus",
    "Swecha eHRS",
    "Scheme Saathi",
  ]);
  await expect(button).toHaveAccessibleName("Show 3 more projects");
  await button.evaluate((b) => b.scrollIntoView({ block: "center" }));
  const initial = await page.evaluate(() => scrollY);
  await button.press("Space");
  await expect(titles).toHaveCount(6);
  await expect(gallery.locator("#faqsense .preview-link")).toBeFocused();
  expect(Math.abs((await page.evaluate(() => scrollY)) - initial)).toBeLessThan(
    2,
  );
  await expect(button).toHaveAccessibleName("Show fewer projects");
  await button.evaluate((b) => b.scrollIntoView({ block: "center" }));
  const before = (await button.boundingBox())!;
  const last = (await gallery.locator("#manim").boundingBox())!;
  expect(before.y).toBeGreaterThanOrEqual(last.y + last.height);
  await button.press("Enter");
  await expect(button).toBeFocused();
  await expect(titles).toHaveCount(3);
  expect(Math.abs((await button.boundingBox())!.y - before.y)).toBeLessThan(2);
  await gallery.getByLabel("Applications").check();
  await expect(titles).toHaveText([
    "Swecha eHRS",
    "MediFlow.ai",
    "Manim Templates",
  ]);
  await expect(button).toBeHidden();
  await gallery.getByLabel("Applied AI").check();
  await expect(titles).toHaveText([
    "Ask Your Corpus",
    "Scheme Saathi",
    "FAQSense",
  ]);
  await expect(button).toBeHidden();
  await gallery.getByLabel("All projects").check();
  await expect(titles).toHaveCount(3);
  await page.setViewportSize({ width: 768, height: 900 });
  await expect(titles).toHaveCount(6);
  await expect(button).toBeHidden();
});
