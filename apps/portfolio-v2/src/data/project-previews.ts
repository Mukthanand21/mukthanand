export const projectPreviewCaptions = {
  "ask-your-corpus":
    "Illustration · Synthetic passage search, not a Corpus screenshot.",
  "swecha-ehrs":
    "Illustration · Synthetic doctor roster, not an eHRS screenshot.",
  "scheme-saathi":
    "Illustration · Synthetic Telegram interaction, not a bot screenshot.",
  faqsense: "Illustration · Synthetic matched FAQ, not an app screenshot.",
  mediflow: "Illustration · Pharmacy inventory workflow",
  manim: "Illustration · Geometry scene, not a rendered Manim lesson.",
} as const;

export type ProjectPreviewId = keyof typeof projectPreviewCaptions;

export const projectPreviewBySlug: ReadonlyMap<string, ProjectPreviewId> =
  new Map([
    ["ask-your-corpus", "ask-your-corpus"],
    ["swecha-ehrs", "swecha-ehrs"],
    ["scheme-saathi", "scheme-saathi"],
    ["faqsense", "faqsense"],
    ["mediflow-ai", "mediflow"],
    ["manim-templates", "manim"],
  ]);
