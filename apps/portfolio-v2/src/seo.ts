import projects from "./data/projects.json";

export const publicPaths = [
  "/",
  ...projects.map(({ id }) => `/projects/${encodeURIComponent(id)}/`),
];

export const indexable =
  import.meta.env.PROD && import.meta.env.PRODUCTION_DEPLOYMENT;
