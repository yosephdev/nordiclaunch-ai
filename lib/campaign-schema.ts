import { z } from "zod";

export const platformSchema = z.enum([
  "Instagram",
  "LinkedIn",
  "Pinterest",
  "X",
  "Threads",
]);

export const campaignRequestSchema = z.object({
  productName: z.string().trim().min(2).max(80),
  productUrl: z.string().trim().url().or(z.literal("")),
  productSummary: z.string().trim().min(20).max(1200),
  audience: z.string().trim().min(4).max(240),
  objective: z.enum(["Launch", "Awareness", "Conversion", "Waitlist"]),
  primaryMarket: z.enum(["Sweden", "Denmark", "Norway"]),
  tone: z.enum(["Warm", "Bold", "Minimal", "Expert"]),
});

const riskSchema = z.object({
  level: z.enum(["low", "medium", "high"]),
  label: z.string(),
  explanation: z.string(),
  saferAlternative: z.string(),
});

const marketSchema = z.object({
  market: z.enum(["Sweden", "Denmark", "Norway"]),
  locale: z.enum(["sv-SE", "da-DK", "nb-NO"]),
  culturalNote: z.string(),
  adaptedTagline: z.string(),
});

const postSchema = z.object({
  id: z.string(),
  platform: platformSchema,
  dayOffset: z.number().int().min(0).max(13),
  time: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/),
  hook: z.string(),
  caption: z.string(),
  rationale: z.string(),
  hashtags: z.array(z.string()).max(8),
  visualDirection: z.string(),
  status: z.enum(["Ready", "Review", "Approved"]),
  score: z.number().int().min(0).max(100),
});

export const campaignSchema = z.object({
  campaignName: z.string(),
  oneLineStrategy: z.string(),
  audienceInsight: z.string(),
  brandVoice: z.array(z.string()).min(3).max(5),
  nordicSignals: z.array(z.string()).min(3).max(5),
  risks: z.array(riskSchema).max(4),
  markets: z.array(marketSchema).length(3),
  posts: z.array(postSchema).min(5).max(8),
  evaluator: z.object({
    culturalFit: z.number().int().min(0).max(100),
    platformFit: z.number().int().min(0).max(100),
    claimSafety: z.number().int().min(0).max(100),
    summary: z.string(),
  }),
});

export type CampaignRequest = z.infer<typeof campaignRequestSchema>;
export type Campaign = z.infer<typeof campaignSchema>;
export type CampaignPost = Campaign["posts"][number];

export const defaultBrief: CampaignRequest = {
  productName: "Norrsken Oat",
  productUrl: "https://example.com/norrsken-oat",
  productSummary:
    "A barista-grade oat drink developed in Gothenburg with Swedish oats, a clean ingredient list, and packaging designed for easy recycling.",
  audience: "Urban Nordic coffee lovers aged 24–40 who value design, local sourcing and everyday sustainability.",
  objective: "Launch",
  primaryMarket: "Sweden",
  tone: "Warm",
};
