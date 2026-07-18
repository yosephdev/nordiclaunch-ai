import { describe, expect, it } from "vitest";
import { campaignRequestSchema, campaignSchema, defaultBrief } from "./campaign-schema";
import { createDemoCampaign } from "./demo-campaign";
import {
  addManualCampaignPost,
  approveCampaignPost,
  approveEntireCampaign,
  updateCampaignPost,
} from "./campaign-actions";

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

describe("campaign interactions", () => {
  it("edits and approves one post without changing the others", () => {
    const campaign = createDemoCampaign(defaultBrief);
    const edited = { ...campaign.posts[0], hook: "A sharper launch hook", status: "Review" as const };
    const updated = updateCampaignPost(campaign, edited);
    const approved = approveCampaignPost(updated, edited.id);

    expect(updated.posts[0].hook).toBe("A sharper launch hook");
    expect(approved.posts[0].status).toBe("Approved");
    expect(approved.posts[1]).toEqual(campaign.posts[1]);
  });

  it("approves every post as one campaign action", () => {
    const campaign = approveEntireCampaign(createDemoCampaign(defaultBrief));
    expect(campaign.posts.every((post) => post.status === "Approved")).toBe(true);
    expect(campaignSchema.parse(campaign)).toEqual(campaign);
  });

  it("adds a review-ready manual post to the second launch week", () => {
    const campaign = addManualCampaignPost(createDemoCampaign(defaultBrief), {
      platform: "Instagram",
      dayOffset: 9,
      time: "10:30",
      hook: "Behind the launch",
      caption: "A founder update for the second week of the launch.",
    });
    const added = campaign.posts.at(-1);

    expect(added?.dayOffset).toBe(9);
    expect(added?.status).toBe("Review");
    expect(campaignSchema.parse(campaign)).toEqual(campaign);
  });
});
