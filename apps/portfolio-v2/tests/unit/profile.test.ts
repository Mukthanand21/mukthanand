import { describe, expect, it } from "vitest";
import profiles from "../../src/data/profile.json";
import { profileSchema } from "../../src/data/profile-schema";

describe("portfolio identity", () => {
  const profile = profiles.find((entry) => entry.id === "mukthanand");

  it("provides the validated profile used by the landing page", () => {
    expect(profileSchema.safeParse(profile).success).toBe(true);
  });

  it("rejects a broken contact destination", () => {
    expect(
      profileSchema.safeParse({ ...profile, email: "missing-at" }).success,
    ).toBe(false);
  });
});
