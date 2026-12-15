import { z } from "astro/zod";

const projectEvidenceSchema = z.object({
  label: z.string().trim().min(1),
  href: z.url(),
  kind: z.enum(["repository", "evidence"]),
});

const demonstrationSchema = z.object({
  label: z.string().trim().min(1),
  href: z.url(),
});

export const projectSchema = z.object({
  order: z.number().int().positive(),
  title: z.string().trim().min(1),
  category: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  overview: z.string().trim().min(1),
  problemStatement: z.string().trim().min(1).optional(),
  contributions: z.array(z.string().trim().min(1)).default([]),
  technologies: z.array(z.string().trim().min(1)).min(1),
  architectureSummary: z.string().trim().min(1).optional(),
  architectureHeading: z.string().default("System architecture."),
  flows: z
    .array(
      z.object({ label: z.string().min(1), steps: z.array(z.string()).min(1) }),
    )
    .default([]),
  architectureLayers: z
    .array(
      z.object({
        label: z.string().trim().min(1),
        name: z.string().trim().min(1),
        detail: z.string().trim().min(1),
      }),
    )
    .default([]),
  architectureDecisions: z
    .array(
      z.object({
        decision: z.string().trim().min(1),
        rationale: z.string().trim().min(1),
      }),
    )
    .default([]),
  decisionsHeading: z.string().trim().min(1).optional(),
  screenshots: z
    .array(
      z.object({
        src: z.string().startsWith("/"),
        alt: z.string().trim().min(1),
        caption: z.string().trim().min(1).optional(),
      }),
    )
    .default([]),
  demonstrations: z.array(demonstrationSchema).default([]),
  challenges: z.array(z.string().trim().min(1)).default([]),
  testing: z.array(z.string().trim().min(1)).default([]),
  learnings: z.array(z.string().trim().min(1)).default([]),
  links: z.array(projectEvidenceSchema).min(1),
});
