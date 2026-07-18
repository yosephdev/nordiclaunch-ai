import { describe, expect, it } from "vitest";
import { campaignRequestSchema, campaignSchema, defaultBrief } from "./campaign-schema";
import { createDemoCampaign } from "./demo-campaign";

describe("campaign contract", () => {
  it("accepts the seeded founder brief", () => {
    expect(campaignRequestSchema.parse(defaultBrief)).toEqual(defaultBrief);
  });

  it("rejects an ungrounded empty product brief", () => {
    expect(() => campaignRequestSchema.parse({ ...defaultBrief, productSummary: "Too short" })).toThrow();
  });

  it("keeps the deterministic demo inside the live structured-output contract", () => {
    const campaign = createDemoCampaign(defaultBrief);
    expect(campaignSchema.parse(campaign)).toEqual(campaign);
    expect(new Set(campaign.posts.map((post) => post.platform)).size).toBe(5);
    expect(campaign.posts.some((post) => post.status === "Review")).toBe(true);
  });
});
