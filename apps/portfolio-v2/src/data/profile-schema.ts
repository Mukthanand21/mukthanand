import { z } from "astro/zod";

export const profileSchema = z.object({
  name: z.string().trim().min(1),
  role: z.string().trim().min(1),
  location: z.string().trim().min(1),
  email: z.email(),
});
