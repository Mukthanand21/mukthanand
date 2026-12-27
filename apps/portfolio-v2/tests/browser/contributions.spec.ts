import { expect, test } from "@playwright/test";
import contributions from "../../../../portfolio-contributions.json" with { type: "json" };

test("publishes all contribution evidence without JavaScript", async ({
  page,
}) => {
  await page.goto("/#contributions");
  const section = page.getByRole("region", {
    name: "Open source contributions.",
  });
  const articles = section.getByRole("article");
  await expect(articles).toHaveCount(5);
  await expect(section.getByRole("link")).toHaveText([
    "MR !179 ↗",
    "Backend !104 ↗",
    "Frontend !218 ↗",
    "MR !200 ↗",
    "MR !197 ↗",
    "MR !38 ↗",
    "PR #117 ↗",
  ]);
  for (const [i, item] of contributions.entries()) {
    const article = articles.nth(i);
    await expect(article.getByRole("heading")).toHaveText(item.title);
    await expect(article).toContainText(item.repository);
    await expect(article).toContainText(item.summary);
    await expect(
      article.getByRole("img", {
        name: item.links[0].url.includes("github.com") ? "GitHub" : "GitLab",
      }),
    ).toBeVisible();
    await expect(article.getByRole("listitem")).toHaveText(item.technologies);
    await expect(article.getByText("Merged", { exact: true })).toBeVisible();
    for (const link of item.links) {
      await expect(
        article.getByRole("link", { name: link.label + ", author" }),
      ).toHaveAttribute("href", link.url);
    }
  }
});

test.describe("contribution navigation", () => {
  test.use({ javaScriptEnabled: true });
  test("supports keyboard navigation and mobile disclosure", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByLabel("Open navigation").press("Enter");
    await page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Contributions" })
      .press("Enter");
    await expect(page).toHaveURL(/#contributions$/);
    await expect(page.getByRole("dialog")).toBeHidden();
    const section = page.locator("#contributions");
    await expect(section.getByRole("heading", { level: 2 })).toBeInViewport();
    const articles = section.getByRole("article");
    const button = section.getByRole("button");
    await expect(articles).toHaveCount(isMobile ? 3 : 5);
    if (!isMobile) {
      await expect(button).toBeHidden();
      return;
    }
    await expect(button).toHaveAccessibleName("Show 2 more contributions");
    await button.evaluate((element) =>
      element.scrollIntoView({ block: "center", behavior: "instant" }),
    );
    const initial = await page.evaluate(() => scrollY);
    await button.press("Space");
    expect(
      Math.abs((await page.evaluate(() => scrollY)) - initial),
    ).toBeLessThan(2);
    await expect(articles.nth(3).getByRole("heading")).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(articles).toHaveCount(5);
    await page.keyboard.press("Tab");
    await expect(articles.nth(3).getByRole("link")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(articles.nth(4).getByRole("link")).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(button).toBeFocused();
    await expect(button).toHaveAccessibleName("Show fewer contributions");
    const before = (await button.boundingBox())!;
    const last = (await articles.last().boundingBox())!;
    expect(before.y).toBeGreaterThanOrEqual(last.y + last.height);
    await page.keyboard.press("Enter");
    await expect(button).toBeFocused();
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect
      .poll(async () => Math.abs((await button.boundingBox())!.y - before.y))
      .toBeLessThan(2);
    await expect(articles).toHaveCount(3);
    await page.setViewportSize({ width: 1280, height: 900 });
    await expect(articles).toHaveCount(5);
    await expect(button).toBeHidden();
  });
});
