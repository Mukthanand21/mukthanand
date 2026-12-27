import { expect, test } from "@playwright/test";

const navigationItems = [
  { name: "Home", href: "#main" },
  { name: "Work", href: "#selected-work" },
  { name: "Contributions", href: "#contributions" },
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

test("connects the MediFlow.ai project card to its documented case study", async ({
  page,
}) => {
  await page.goto("/");
  const projectCard = page.locator("#mediflow");
  const projectLink = projectCard.getByRole("link", {
    name: "View project",
    exact: true,
  });
  await expect(projectLink).toHaveAttribute("href", "/projects/mediflow-ai/");
  await projectLink.click();

  await expect(page).toHaveURL(/\/projects\/mediflow-ai\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "MediFlow.ai",
  );
  await expect(page.getByRole("heading", { name: "Overview" })).toBeVisible();
  await expect(page.locator(".architecture h2")).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Engineering contributions" }),
  ).toBeVisible();
  await expect(page.locator(".technology-list")).toContainText("PostgreSQL");
  await expect(page.locator(".architecture")).toContainText(
    "Linear Regression",
  );
  expect(await page.locator(".technology-list img").count()).toBeGreaterThan(0);
  await expect(
    page.getByText("Illustration · Pharmacy inventory workflow"),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "GitHub repository" }),
  ).toHaveAttribute("href", "https://github.com/Mukthanand21/MediFlow.ai");
  await expect(page.getByRole("heading", { name: "Screenshots" })).toHaveCount(
    0,
  );
  const projectNavigation = page.getByRole("navigation", {
    name: "Project navigation",
  });
  await expect(
    projectNavigation.getByRole("link", { name: /Previous project FAQSense/ }),
  ).toHaveAttribute("href", "/projects/faqsense/");
  await expect(
    projectNavigation.getByRole("link", {
      name: /Next project Manim Templates/,
    }),
  ).toHaveAttribute("href", "/projects/manim-templates/");
});

const projectPages = [
  {
    cardId: "ask-your-corpus",
    slug: "ask-your-corpus",
    title: "Ask Your Corpus",
    next: "Swecha eHRS",
  },
  {
    cardId: "swecha-ehrs",
    slug: "swecha-ehrs",
    title: "Swecha eHRS",
    previous: "Ask Your Corpus",
    next: "Scheme Saathi",
  },
  {
    cardId: "scheme-saathi",
    slug: "scheme-saathi",
    title: "Scheme Saathi",
    previous: "Swecha eHRS",
    next: "FAQSense",
  },
  {
    cardId: "faqsense",
    slug: "faqsense",
    title: "FAQSense",
    previous: "Scheme Saathi",
    next: "MediFlow.ai",
  },
  {
    cardId: "mediflow",
    slug: "mediflow-ai",
    title: "MediFlow.ai",
    previous: "FAQSense",
    next: "Manim Templates",
  },
  {
    cardId: "manim",
    slug: "manim-templates",
    title: "Manim Templates",
    previous: "MediFlow.ai",
  },
] as const;

test("connects every homepage project card to its case study", async ({
  page,
}) => {
  await page.goto("/");
  for (const project of projectPages) {
    await expect(
      page
        .locator(`#${project.cardId}`)
        .getByRole("link", { name: "View project", exact: true }),
    ).toHaveAttribute("href", `/projects/${project.slug}/`);
  }
});

test("links titles, previews and secondary project actions", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator(".wall > article");
  await expect(cards).toHaveCount(6);

  for (const project of projectPages) {
    const card = page.locator(`#${project.cardId}`);
    await expect(
      card.getByRole("heading", { level: 3 }).getByRole("link"),
    ).toHaveAttribute("href", `/projects/${project.slug}/`);

    const previewLink = card.locator(".preview-link");
    if (project.cardId === "swecha-ehrs") {
      await expect(previewLink).toHaveCount(0);
      await expect(card.getByRole("radio")).toHaveCount(2);
    } else {
      await expect(previewLink).toHaveAttribute(
        "href",
        `/projects/${project.slug}/`,
      );
      await expect(previewLink).toHaveAttribute(
        "aria-label",
        `View ${project.title} project`,
      );
      await expect(
        previewLink.locator("a, button, input, select, textarea"),
      ).toHaveCount(0);
    }
  }

  await expect(
    page.locator("#ask-your-corpus").getByRole("link", { name: "Client repo" }),
  ).toHaveAttribute("href", "https://code.swecha.org/corpus/corpus-client-app");
  await expect(
    page.locator("#swecha-ehrs").getByRole("link", { name: "Frontend" }),
  ).toHaveAttribute(
    "href",
    "https://code.swecha.org/healthcare/medical-camp/ehrs-frontend-vite",
  );
  await expect(
    page.locator("#swecha-ehrs").getByRole("link", { name: "Backend" }),
  ).toHaveAttribute(
    "href",
    "https://code.swecha.org/healthcare/medical-camp/ehrs-fastapi",
  );
  await expect(
    page.locator("#faqsense").getByRole("link", { name: "Demo" }),
  ).toHaveAttribute("href", "https://faqsense.streamlit.app/");
  await expect(
    page.locator("#scheme-saathi").getByRole("link", { name: "Demo" }),
  ).toHaveAttribute("href", "https://t.me/scheme_saathi_bot");

  for (const action of await page.locator(".secondary a").all()) {
    const box = await action.boundingBox();
    if (!box) throw new Error("A secondary project action is missing.");
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
});

test("keeps each project action row on one horizontal line", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 1200 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  const articles = page.locator(".wall > article");
  await expect(articles).toHaveCount(6);
  const primaryButtons = [];
  for (let index = 0; index < 6; index += 1) {
    const card = articles.nth(index);
    const button = await card.locator(".primary").boundingBox();
    if (!button) throw new Error("A primary project action is missing.");
    expect(button.height).toBeGreaterThanOrEqual(44);

    const center = button.y + button.height / 2;
    const secondary = await card.locator(".secondary a").all();
    expect(secondary.length).toBeGreaterThan(0);
    for (const link of secondary) {
      const box = await link.boundingBox();
      if (!box) throw new Error("A secondary project action is missing.");
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(
        Math.abs(box.y + box.height / 2 - center),
        "secondary actions should share the primary action's center line",
      ).toBeLessThanOrEqual(1.5);
    }

    primaryButtons.push(button);
  }

  for (const row of [primaryButtons.slice(0, 3), primaryButtons.slice(3)]) {
    const positions = row.map((box) => box.y);
    expect(Math.max(...positions) - Math.min(...positions)).toBeLessThanOrEqual(
      1,
    );
  }
});

test("renders the remaining case studies with labeled diagrams and ordered navigation", async ({
  page,
}) => {
  for (const project of projectPages) {
    const response = await page.goto(`/projects/${project.slug}/`);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      project.title,
    );
    await expect(page.locator(".architecture h2")).toBeVisible();
    const compact = (page.viewportSize()?.width ?? 1280) <= 760;
    await expect(
      page.locator(
        `.architecture .arch-svg.${compact ? "compact" : "desktop"}`,
      ),
    ).toBeVisible();
    await expect(
      page.locator(
        `.architecture .arch-svg.${compact ? "desktop" : "compact"}`,
      ),
    ).toBeHidden();
    await expect(page.locator(".architecture .arch-legend")).toBeVisible();
    await expect(page.locator(".case-hero figcaption")).toContainText(
      "Illustration",
    );

    const navigation = page.getByRole("navigation", {
      name: "Project navigation",
    });
    if ("previous" in project) {
      await expect(
        navigation.getByRole("link", {
          name: new RegExp(`Previous project ${project.previous}`),
        }),
      ).toBeVisible();
    } else {
      await expect(navigation.locator(".previous")).toHaveCount(0);
    }
    if ("next" in project) {
      await expect(
        navigation.getByRole("link", {
          name: new RegExp(`Next project ${project.next}`),
        }),
      ).toBeVisible();
    } else {
      await expect(navigation.locator(".next")).toHaveCount(0);
    }
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test("keeps the MediFlow.ai case study within a phone viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const response = await page.goto("/projects/mediflow-ai/");
  expect(response?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "MediFlow.ai",
  );
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
});

test("labels internship metrics and team coordination clearly", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByText("Internship in numbers")).toBeVisible();
  await expect(page.getByText("Team coordination.")).toBeVisible();
  await expect(page.locator(".metrics li")).toHaveCount(5);
  await expect(page.locator(".viswam .proof")).toHaveAttribute(
    "href",
    "/credentials/viswam-internship.png",
  );
  await expect(page.locator(".skillbanc .proof")).toHaveAttribute(
    "href",
    "/credentials/skillbanc-internship-certificate.pdf",
  );
});

test("keeps the Viswam experience entry within a phone viewport", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator(".viswam").scrollIntoViewIfNeeded();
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
      `/illustrations/window-${name}.webp`,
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
  await expect(header.getByLabel("Open navigation")).toBeHidden();
  await expect(header.getByLabel("Close navigation")).toBeHidden();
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

test("styles project filters as pills beside the heading", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 1000 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  const heading = await page.locator("#selected-work").boundingBox();
  const filters = await page
    .getByRole("group", { name: "Filter projects" })
    .boundingBox();
  if (!heading || !filters) {
    throw new Error("The project filters must be visible.");
  }

  expect(filters.x).toBeGreaterThan(heading.x + heading.width);
  expect(filters.y).toBeLessThan(heading.y + heading.height);
  expect(filters.y + filters.height).toBeGreaterThan(heading.y);

  await expect(page.getByRole("radio", { name: "All projects" })).toBeChecked();
  const active = page.locator('label:has(input[id="all"])');
  expect(
    await active.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    ),
  ).toBe("rgb(40, 76, 64)");

  const inactive = page.locator('label:has(input[id="ai"])');
  expect(
    await inactive.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    ),
  ).toBe("rgba(0, 0, 0, 0)");
  expect(
    await inactive.evaluate(
      (element) => getComputedStyle(element).borderTopColor,
    ),
  ).toBe("rgb(200, 198, 182)");

  for (const label of await page.locator(".head label").all()) {
    const box = await label.boundingBox();
    if (!box) throw new Error("A project filter is missing.");
    expect(box.height).toBeGreaterThanOrEqual(44);
  }
});

test("stacks project filters below the heading on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  const heading = await page.locator("#selected-work").boundingBox();
  const filters = await page
    .getByRole("group", { name: "Filter projects" })
    .boundingBox();
  if (!heading || !filters) {
    throw new Error("The project filters must be visible.");
  }

  expect(filters.y).toBeGreaterThanOrEqual(heading.y + heading.height);
  expect(Math.abs(filters.x - heading.x)).toBeLessThanOrEqual(1);
});

test("keeps project filters inside a 320px screen", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");

  const viewport = await page.evaluate(
    () => document.documentElement.clientWidth,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(viewport + 1);

  for (const label of await page.locator(".head label").all()) {
    const box = await label.boundingBox();
    if (!box) throw new Error("A project filter is missing.");
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport + 1);
  }
});

test("keeps Work underlined while reading a case study", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/projects/ask-your-corpus/");

  const work = page.locator('nav a[data-nav="work"]');
  await expect(work).toHaveAttribute("aria-current", "location");
  await expect
    .poll(() =>
      work.evaluate(
        (element) => getComputedStyle(element, "::after").transform,
      ),
    )
    .toBe("matrix(1, 0, 0, 1, 0, 0)");
});

test("underlines the section a homepage link targets", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/#selected-work");

  const work = page.locator('nav a[data-nav="work"]');
  const skills = page.locator('nav a[data-nav="skills"]');
  await expect(work).not.toHaveAttribute("aria-current", "location");
  await expect
    .poll(() =>
      work.evaluate(
        (element) => getComputedStyle(element, "::after").transform,
      ),
    )
    .toBe("matrix(1, 0, 0, 1, 0, 0)");
  await expect
    .poll(() =>
      skills.evaluate(
        (element) => getComputedStyle(element, "::after").transform,
      ),
    )
    .toBe("matrix(0, 0, 0, 1, 0, 0)");
});

test("adds a soft shadow to linked previews and keeps the roster steady", async ({
  page,
}) => {
  await page.goto("/");

  const shadow = await page
    .locator("#ask-your-corpus .preview")
    .evaluate((element) => getComputedStyle(element).boxShadow);
  expect(shadow).not.toBe("none");

  const roster = page.locator("#swecha-ehrs .preview > :first-child");
  await page.getByLabel("Ended", { exact: true }).check();
  await expect
    .poll(() =>
      roster.evaluate((element) => getComputedStyle(element).translate),
    )
    .toBe("none");

  await page.locator("#swecha-ehrs").hover();
  await expect
    .poll(() =>
      roster.evaluate((element) => getComputedStyle(element).translate),
    )
    .toBe("none");
});

test.describe("CTA press feedback", () => {
  test.use({ javaScriptEnabled: true });

  test("moves CTA arrows and scales actions on press", async ({ page }) => {
    await page.setViewportSize({ width: 1366, height: 1000 });
    await page.goto("/");
    await page.evaluate(() => {
      document.addEventListener(
        "click",
        (event) => {
          const target = event.target;
          if (
            target instanceof Element &&
            target.closest(".primary, .head label")
          ) {
            event.preventDefault();
          }
        },
        true,
      );
    });

    const primary = page.locator("#ask-your-corpus .primary");
    await primary.scrollIntoViewIfNeeded();
    await primary.hover();
    await expect
      .poll(() =>
        primary
          .locator("span")
          .evaluate((element) => getComputedStyle(element).transform),
      )
      .toBe("matrix(1, 0, 0, 1, 3, 0)");

    const box = await primary.boundingBox();
    if (!box) throw new Error("The primary project action is missing.");
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.down();
    await expect
      .poll(() =>
        primary.evaluate((element) => getComputedStyle(element).transform),
      )
      .toBe("matrix(0.97, 0, 0, 0.97, 0, 0)");
    await page.mouse.up();

    const pill = page.locator('label:has(input[id="applications"])');
    await pill.scrollIntoViewIfNeeded();
    const moved = await pill.boundingBox();
    if (!moved) throw new Error("The application filter is missing.");
    await page.mouse.move(
      moved.x + moved.width / 2,
      moved.y + moved.height / 2,
    );
    await page.mouse.down();
    await expect
      .poll(() =>
        pill.evaluate((element) => getComputedStyle(element).transform),
      )
      .toBe("matrix(0.97, 0, 0, 0.97, 0, 0)");
    await page.mouse.up();
  });
});

test("scales the certificate thumbnail without moving its caption", async ({
  page,
}) => {
  await page.goto("/");

  const proof = page.locator(".skillbanc .proof");
  await proof.scrollIntoViewIfNeeded();
  await proof.focus();
  await expect
    .poll(() =>
      proof
        .locator("img")
        .evaluate((element) => getComputedStyle(element).transform),
    )
    .toBe("matrix(1.02, 0, 0, 1.02, 0, 0)");
  expect(
    await proof
      .locator("span")
      .evaluate((element) => getComputedStyle(element).transform),
  ).toBe("none");
  expect(
    await proof.evaluate((element) => getComputedStyle(element).outlineStyle),
  ).toBe("solid");
});

test("suppresses the new transforms when motion is reduced", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 1366, height: 1000 });
  await page.goto("/#selected-work");

  const work = page.locator('nav a[data-nav="work"]');
  await expect
    .poll(() =>
      work.evaluate(
        (element) => getComputedStyle(element, "::after").transform,
      ),
    )
    .toBe("matrix(1, 0, 0, 1, 0, 0)");

  const link = page.locator("#ask-your-corpus .preview-link");
  await link.scrollIntoViewIfNeeded();
  await link.hover();
  await expect
    .poll(() =>
      link
        .locator(".preview > :first-child")
        .evaluate((element) => getComputedStyle(element).translate),
    )
    .toBe("none");

  const primary = page.locator("#ask-your-corpus .primary");
  await primary.hover();
  await expect
    .poll(() =>
      primary
        .locator("span")
        .evaluate((element) => getComputedStyle(element).transform),
    )
    .toBe("none");
});

test("keeps project actions readable and reachable at 320px", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));

  const viewport = await page.evaluate(
    () => document.documentElement.clientWidth,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(viewport + 1);

  const actions = await page.locator(".card-actions a").all();
  expect(actions.length).toBeGreaterThan(6);

  for (const action of actions) {
    const box = await action.boundingBox();
    if (!box) throw new Error("A project action is missing.");
    expect(box.height).toBeGreaterThanOrEqual(44);
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport + 1);
  }
});

test("keeps only primary links in the desktop header", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");

  const header = page.locator("header#top");
  const navigation = header.getByRole("navigation", { name: "Primary" });
  await expect(navigation.getByRole("link")).toHaveText([
    "Work",
    "Contributions",
    "Skills",
    "Experience",
  ]);
  await expect(header.getByLabel("Open navigation")).toBeHidden();
  await expect(header.getByLabel("Close navigation")).toBeHidden();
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

  test("pauses the hero out of view and resumes the same animation", async ({
    page,
  }) => {
    await page.goto("/");
    const pilot = page.locator(".banner-frame .pilot");
    const animation = await pilot.evaluateHandle(
      (element) => element.getAnimations()[0],
    );
    const active = page.locator(".role-word.is-active");
    await page.evaluate(() => scrollTo({ top: 2000, behavior: "instant" }));
    await expect(pilot).toHaveCSS("animation-play-state", "paused");
    await animation.evaluate(async (a) => {
      await a.ready;
    });
    const pausedAt = await animation.evaluate((a) => Number(a.currentTime));
    const role = await active.textContent();
    // Wait past a full rotation interval while the role is outside the viewport.
    await page.waitForTimeout(3000);
    expect(await active.textContent()).toBe(role);
    expect(await animation.evaluate((a) => Number(a.currentTime))).toBe(
      pausedAt,
    );
    await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
    await expect(pilot).toHaveCSS("animation-play-state", "running");
    await expect
      .poll(() => animation.evaluate((a) => Number(a.currentTime)))
      .toBeGreaterThan(pausedAt);
    await expect(active).not.toHaveText(role!);
  });

  test("cycles through the role titles", async ({ page }) => {
    await page.clock.install();
    await page.goto("/");

    const activeRole = page.locator(".role-word.is-active");
    await expect(activeRole).toHaveText("Backend Engineer");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    const rotator = page.locator(".role-rotator");
    const initialBounds = await rotator.boundingBox();
    await page.clock.runFor(2800);
    await expect(activeRole).toHaveText("Full Stack Developer");
    expect(await rotator.boundingBox()).toEqual(initialBounds);
    await page.clock.runFor(2800);
    await expect(activeRole).toHaveText("Open Source Contributor");
    expect(await rotator.boundingBox()).toEqual(initialBounds);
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

  test("keeps the fallback menu hidden while mobile navigation initializes", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");

    const expectFallbackMenuHidden = async () => {
      const display = await page
        .locator("#primary-navigation")
        .evaluate((navigation) => {
          if (!(navigation instanceof HTMLElement)) {
            throw new Error("The primary navigation is missing.");
          }
          const header = navigation.closest("header");
          if (!header) throw new Error("The navigation header is missing.");

          const wasHidden = navigation.hidden;
          const wasReady = header.hasAttribute("data-mobile-menu-ready");
          navigation.hidden = false;
          header.removeAttribute("data-mobile-menu-ready");
          const computedDisplay = getComputedStyle(navigation).display;
          if (wasReady) header.setAttribute("data-mobile-menu-ready", "");
          navigation.hidden = wasHidden;
          return computedDisplay;
        });

      expect(display).toBe("none");
    };

    await expectFallbackMenuHidden();

    await page
      .locator("#ask-your-corpus")
      .getByRole("link", { name: "View project", exact: true })
      .click();
    await expect(page).toHaveURL(/\/projects\/ask-your-corpus\/$/);
    await expectFallbackMenuHidden();
  });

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
    "SQL",
    "REST APIs",
    "Git",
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
    "Java",
    "Git",
    "C",
    "JavaScript",
    "SQL",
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
    "/credentials/skillbanc-thumb.webp",
  );
  await certificate.scrollIntoViewIfNeeded();
  await expect(certificate.locator("img")).toHaveJSProperty(
    "naturalWidth",
    336,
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
  await page.getByRole("radio", { name: "Applied AI" }).check();
  await expect(
    page.getByRole("heading", { name: "Ask Your Corpus", exact: true }),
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

test("fits the introduction and actions on a laptop", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await expect(page.locator(".profile-text")).toBeInViewport({ ratio: 1 });
});

test("stacks mobile skill headings above their tools", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const group of await page.locator(".capabilities .groups > div").all()) {
    const heading = await group.locator("h3").boundingBox();
    const tools = await group.locator("ul").boundingBox();
    if (!heading || !tools) throw new Error("Skill group is missing content");
    expect(heading.y + heading.height).toBeLessThanOrEqual(tools.y);
  }
});

test("serves the portfolio icons and sharing image", async ({ page }) => {
  await page.goto("/");
  for (const selector of [
    'link[rel="icon"][type="image/svg+xml"]',
    'link[rel="apple-touch-icon"]',
    'meta[property="og:image"]',
  ]) {
    const asset = await page
      .locator(selector)
      .evaluate((el) => el.getAttribute("href") ?? el.getAttribute("content"));
    expect(asset).toBeTruthy();
    // Verify the local build even when social metadata uses the production origin.
    const response = await page.request.get(
      new URL(asset!, page.url()).pathname,
    );
    expect(response.ok()).toBe(true);
    expect(response.headers()["content-type"]).toMatch(/^image\//);
  }
});

test.describe("footer signature", () => {
  test.use({ javaScriptEnabled: true });
  test("replays on demand and stays visible with reduced motion", async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto("/");
    const replay = page.getByRole("button", {
      name: "Replay handwritten signature",
    });
    const name = page.locator(".signature span");
    await replay.scrollIntoViewIfNeeded();
    await expect(name).toHaveCSS("opacity", "1");
    await replay.press("Enter");
    await expect(name).toHaveCSS("opacity", "0");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await expect(replay).toBeHidden();
    await expect(name).toHaveCSS("opacity", "1");
  });
});
