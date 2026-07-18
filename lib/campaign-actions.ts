import type { Campaign, CampaignPost } from "./campaign-schema";

export type ManualPostInput = Pick<CampaignPost, "platform" | "dayOffset" | "time" | "hook" | "caption">;

export function updateCampaignPost(campaign: Campaign, nextPost: CampaignPost): Campaign {
  return {
    ...campaign,
    posts: campaign.posts.map((post) => post.id === nextPost.id ? nextPost : post),
  };
}

export function approveCampaignPost(campaign: Campaign, postId: string): Campaign {
  return {
    ...campaign,
    posts: campaign.posts.map((post) => post.id === postId ? { ...post, status: "Approved" as const } : post),
  };
}

export function approveEntireCampaign(campaign: Campaign): Campaign {
  return {
    ...campaign,
    posts: campaign.posts.map((post) => ({ ...post, status: "Approved" as const })),
  };
}

export function addManualCampaignPost(campaign: Campaign, input: ManualPostInput): Campaign {
  const taken = new Set(campaign.posts.map((post) => post.id));
  let suffix = campaign.posts.length + 1;
  while (taken.has(`manual-${suffix}`)) suffix += 1;

  const post: CampaignPost = {
    id: `manual-${suffix}`,
    ...input,
    rationale: "Manually added to complete the launch sequence; review the copy before approval.",
    hashtags: [],
    visualDirection: "Add a visual direction before publishing.",
    status: "Review",
    score: 0,
  };

  return { ...campaign, posts: [...campaign.posts, post] };
}
