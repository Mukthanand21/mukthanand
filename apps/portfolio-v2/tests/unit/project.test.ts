import { describe, expect, it } from "vitest";
import projects from "../../src/data/projects.json";
import { projectSchema } from "../../src/data/project-schema";

describe("project case studies", () => {
  it("validates every documented project in its navigation order", () => {
    expect(projects.map(({ id }) => id)).toEqual([
      "ask-your-corpus",
      "swecha-ehrs",
      "scheme-saathi",
      "faqsense",
      "mediflow-ai",
      "manim-templates",
    ]);
    for (const project of projects) {
      expect(projectSchema.safeParse(project).success).toBe(true);
    }
    expect(projects.map(({ order }) => order)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  it("keeps undocumented case-study details empty and rejects invalid links", () => {
    const project = projects.find(({ id }) => id === "mediflow-ai");
    const schemeSaathi = projects.find(({ id }) => id === "scheme-saathi");
    if (!project || !schemeSaathi) {
      throw new Error("A project case study is missing.");
    }

    const parsed = projectSchema.parse({
      ...project,
      contributions: undefined,
      architectureDecisions: undefined,
    });
    expect(parsed.contributions).toEqual([]);
    expect(parsed.architectureDecisions).toEqual([]);
    expect(parsed.screenshots).toEqual([]);
    expect(parsed.demonstrations).toEqual([]);
    expect(schemeSaathi.contributions.length).toBeGreaterThan(0);
    expect(
      project.architectureLayers.some(
        ({ name }) => name === "Linear Regression",
      ),
    ).toBe(true);

    const repositoryLink = project.links[0];
    if (!repositoryLink) throw new Error("The repository link is missing.");

    expect(
      projectSchema.safeParse({
        ...project,
        links: [{ ...repositoryLink, href: "not-a-url" }],
      }).success,
    ).toBe(false);
    expect(projectSchema.safeParse({ ...project, order: 0 }).success).toBe(
      false,
    );
  });

  it("uses explicit terminology for project keys, tests and implementation history", () => {
    const askYourCorpus = projects.find(({ id }) => id === "ask-your-corpus");
    const ehrs = projects.find(({ id }) => id === "swecha-ehrs");
    const mediflow = projects.find(({ id }) => id === "mediflow-ai");

    expect(
      askYourCorpus?.architectureLayers.map(({ detail }) => detail).join(" "),
    ).toContain("Bring Your Own Key (BYOK)");
    expect(ehrs?.technologies).toEqual(
      expect.arrayContaining(["Vitest", "React Testing Library"]),
    );
    expect(mediflow?.decisionsHeading).toBe("Implementation History");
  });
});
