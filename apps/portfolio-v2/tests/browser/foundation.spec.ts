import { expect, test } from "@playwright/test";

const navigationItems = [
  { name: "Home", href: "#main" },
  { name: "Work", href: "#selected-work" },
  { name: "Skills", href: "#capabilities-title" },
  { name: "Experience", href: "#experience-title" },
  { name: "About", href: "#about-me" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
] as const;

test("publishes the new introduction and contact as static HTML", async ({
  page,
}) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Mukthanand Reddy Marri",
  );
  const heroRole = page.locator(".intro > .role");
  await expect(page.locator(".intro > h1 + .role")).toHaveCount(1);
  await expect(heroRole).not.toContainText("Hyderabad, India");
  const heroLocation = page.locator(".intro > .profile-location");
  await expect(heroLocation).toContainText("Hyderabad, India");
  await expect(heroLocation.locator("svg")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
  await expect(page.locator(".visually-hidden")).toContainText(
    "Backend Engineer, Full Stack Developer, and Open Source Contributor",
  );
  const banner = page.locator(".profile-cover");
  await expect(
    banner.getByRole("link", { name: "View projects" }),
  ).toHaveAttribute("href", "#selected-work");
  const contact = page.locator("header .desk");
  if (await contact.isVisible()) {
    await expect(contact).toHaveAttribute("href", "#contact");
  }
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  const navigation = page.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link", { name: "Work" })).toHaveAttribute(
    "href",
    "#selected-work",
  );
  await expect(
    page.getByRole("main").getByRole("link", { name: "Résumé" }),
  ).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("uses the layered banner and keeps the previous homepage artwork", async ({
  page,
}) => {
  await page.goto("/");
  const banner = page.locator(".banner-frame .banner-background");
  await expect(banner).toHaveAttribute(
    "src",
    "/illustrations/adrift-tech-v2-clean.webp",
  );
  await expect(banner).toHaveAttribute("width", "1200");
  await expect(banner).toHaveAttribute("height", "540");
  await expect(banner).toHaveAttribute("loading", "eager");
  await expect(banner).toHaveAttribute(
    "alt",
    /astronaut floats with a glowing laptop/i,
  );
  const windows = page.locator(".floating-window");
  await expect(windows).toHaveCount(4);
  for (const [index, name] of ["terminal", "build", "plan", "main"].entries()) {
    await expect(windows.nth(index)).toHaveAttribute(
      "src",
      `/illustrations/window-${name}.png`,
    );
  }
  await expect(page.locator(".floating-robot")).toHaveAttribute(
    "src",
    "/illustrations/robot-float.png",
  );

  await page.goto("/previous-homepage/");
  await expect(
    page.getByRole("img", { name: "The engineering desk" }),
  ).toBeVisible();
});

test("animates banner details and respects reduced-motion preferences", async ({
  page,
}) => {
  await page.goto("/");
  const windows = page.locator(".floating-window");
  const robot = page.locator(".floating-robot");
  const star = page.locator(".banner-motion .twinkle").first();

  await expect(windows).toHaveCount(4);
  await expect(robot).toHaveCount(1);
  await expect(page.locator(".route-runner")).toHaveCount(0);
  expect(
    await star.evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("star-twinkle");
  expect(
    await windows
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("window-float");
  expect(
    await robot.evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("robot-float");
  const startingY = await robot.evaluate(
    (element) => new DOMMatrix(getComputedStyle(element).transform).m42,
  );
  await expect
    .poll(
      async () => {
        const currentY = await robot.evaluate(
          (element) => new DOMMatrix(getComputedStyle(element).transform).m42,
        );
        return Math.abs(currentY - startingY);
      },
      { timeout: 2000 },
    )
    .toBeGreaterThan(0.05);
  await page.emulateMedia({ reducedMotion: "reduce" });
  expect(
    await star.evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
  expect(
    await windows
      .first()
      .evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
  expect(
    await robot.evaluate((element) => getComputedStyle(element).animationName),
  ).toBe("none");
});

test("keeps all section links available on narrow screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/");

  const header = page.locator("header#top");
  const brand = header.locator(".brand");
  const navigation = header.getByRole("navigation", { name: "Primary" });
  await expect(brand).toHaveText("Mukthanand");
  await expect(brand.locator("span")).toHaveCount(0);
  await expect(header.locator(".menu-toggle")).toBeHidden();
  await expect(navigation).toBeVisible();
  const links = navigation.getByRole("link");
  await expect(links).toHaveText(navigationItems.map(({ name }) => name));
  for (const [index, { href }] of navigationItems.entries()) {
    await expect(links.nth(index)).toHaveAttribute("href", href);
  }

  const navigationBounds = await navigation.boundingBox();
  const viewportWidth = await page.evaluate(
    () => document.documentElement.clientWidth,
  );
  if (!navigationBounds) {
    throw new Error("The mobile section links must be visible.");
  }
  expect(navigationBounds.x).toBeGreaterThanOrEqual(0);
  expect(navigationBounds.x + navigationBounds.width).toBeLessThanOrEqual(
    viewportWidth,
  );
});

test("keeps only primary links in the desktop header", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const header = page.locator("header#top");
  const navigation = header.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link")).toHaveText([
    "Work",
    "Skills",
    "Experience",
  ]);
  await expect(header.locator(".menu-toggle")).toBeHidden();
});

test("lazy-loads skill icons below the hero", async ({ page }) => {
  await page.goto("/");

  const skillIcons = page.locator(".skill-icon");
  await expect(skillIcons).not.toHaveCount(0);
  await expect(page.locator(".skill-icon:not([loading='lazy'])")).toHaveCount(
    0,
  );
});

test.describe("hero role rotation", () => {
  test.use({ javaScriptEnabled: true });

  test("cycles through the role titles", async ({ page }) => {
    await page.clock.install();
    await page.goto("/");

    const activeRole = page.locator(".role-word.is-active");
    await expect(activeRole).toHaveText("Backend Engineer");
    await page.clock.runFor(2800);
    await expect(activeRole).toHaveText("Full Stack Developer");
    await page.clock.runFor(2800);
    await expect(activeRole).toHaveText("Open Source Contributor");
  });

  test("keeps the first role when reduced motion is requested", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install();
    await page.goto("/");

    const activeRole = page.locator(".role-word.is-active");
    await expect(activeRole).toHaveText("Backend Engineer");
    await page.clock.runFor(8400);
    await expect(activeRole).toHaveText("Backend Engineer");
  });
});

test.describe("mobile navigation", () => {
  test.use({ javaScriptEnabled: true });

  test("opens, closes with Escape, and follows a navigation link", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const header = page.locator("header#top");
    const navigation = header.getByRole("navigation", { name: "Primary" });
    const openButton = header.getByRole("button", {
      name: "Open navigation",
    });
    await expect(openButton).toBeVisible();
    await expect(navigation).toBeHidden();
    await openButton.click();

    const closeButton = header.getByRole("button", {
      name: "Close navigation",
    });
    await expect(closeButton).toHaveAttribute("aria-expanded", "true");
    await expect(navigation).toBeVisible();
    const links = navigation.getByRole("link");
    await expect(links).toHaveText(navigationItems.map(({ name }) => name));
    for (const [index, { href }] of navigationItems.entries()) {
      await expect(links.nth(index)).toHaveAttribute("href", href);
    }

    await page.keyboard.press("Escape");
    await expect(navigation).toBeHidden();
    await expect(openButton).toBeFocused();
    await expect(openButton).toHaveAttribute("aria-expanded", "false");

    await openButton.click();
    await navigation.getByRole("link", { name: "Work" }).click();
    await expect(page).toHaveURL(/#selected-work$/);
    await expect(navigation).toBeHidden();
  });
});

test("shows the requested technical-skill categories and tools", async ({
  page,
}) => {
  await page.goto("/");
  const skills = page.getByRole("region", { name: "Technical skills." });
  await expect(skills.locator(".groups h3")).toHaveText([
    "Languages",
    "Backend & APIs",
    "Databases",
    "Frontend",
    "DevOps & Cloud",
    "Testing",
    "AI & ML",
    "Core CS",
  ]);
  for (const tool of [
    "Java",
    "FastAPI",
    "Data Structures & Algorithms",
    "MySQL",
    "GitLab CI/CD",
    "AWS",
    "Tailwind CSS",
    "Prompt Engineering",
    "Bruno",
    "Postman",
  ]) {
    await expect(skills.getByText(tool, { exact: true })).toBeVisible();
  }
  for (const tool of [
    "Python",
    "C",
    "JavaScript",
    "FastAPI",
    "Flask",
    "PostgreSQL",
    "MySQL",
    "GitLab CI/CD",
    "Docker",
    "AWS",
    "Linux",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Bruno",
    "Postman",
  ]) {
    await expect(
      skills.getByText(tool, { exact: true }).locator(".skill-icon"),
    ).toHaveCount(1);
  }
});

test("connects hero actions and closing navigation", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Experience" })
    .click();
  await expect(page).toHaveURL(/#experience-title$/);
  const contact = page.locator("header .desk");
  if (await contact.isVisible()) {
    await contact.click();
    await expect(page).toHaveURL(/#contact$/);
  } else {
    await page.locator("#contact").scrollIntoViewIfNeeded();
  }
  await expect(
    page
      .getByRole("contentinfo")
      .getByRole("link", { name: "mukthanandreddy21@gmail.com" }),
  ).toHaveAttribute("href", "mailto:mukthanandreddy21@gmail.com");
  await page.getByRole("link", { name: "Back to top" }).click();
  await expect(page).toHaveURL(/#top$/);
});

test("links the Skillbanc internship certificate", async ({ page }) => {
  await page.goto("/");
  const certificate = page.locator(".skillbanc .proof");
  await expect(certificate).toHaveAttribute(
    "href",
    "/credentials/skillbanc-internship-certificate.pdf",
  );
  await expect(certificate.locator("img")).toHaveAttribute(
    "src",
    "/credentials/skillbanc-internship-certificate.png",
  );
  await certificate.scrollIntoViewIfNeeded();
  await expect(certificate.locator("img")).toHaveJSProperty(
    "naturalWidth",
    1200,
  );
  const response = await page.request.get(
    new URL(
      "/credentials/skillbanc-internship-certificate.pdf",
      page.url(),
    ).toString(),
  );
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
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

test("keeps the illustrated desk visible with motion reduced", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/previous-homepage/");
  const desk = page.getByRole("img", { name: "The engineering desk" });
  await expect(desk).toBeVisible();
  for (const detail of [".cursor", ".signal", ".phosphor"]) {
    await expect(desk.locator(detail)).toHaveCSS("animation-name", "none");
  }
});

test.describe("living desk", () => {
  test.use({ javaScriptEnabled: true });
  test("runs the sample automatically and preserves the reader result", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/previous-homepage/");
    const desk = page.locator("[data-workspace]");
    await expect(desk).toHaveAttribute("data-step", "result");
    await expect(
      desk.getByRole("button", { name: /sample query/i }),
    ).toHaveCount(0);
    await expect(desk.getByRole("status")).toContainText("The seed bank");
  });

  test("shows the query result without animation when reduced motion is enabled", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/previous-homepage/");
    const desk = page.locator("[data-workspace]");
    await expect(desk).toHaveAttribute("data-step", "result");
    await expect(
      desk.getByRole("button", { name: /sample query/i }),
    ).toHaveCount(0);
    await expect(desk.getByRole("status")).toContainText("The seed bank");
    await expect(desk.locator(".response")).toHaveCSS("animation-name", "none");
  });
});
