import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { profileSchema } from "./data/profile-schema";

export const collections = {
  profiles: defineCollection({
    loader: file("src/data/profile.json"),
    schema: profileSchema,
  }),
};
