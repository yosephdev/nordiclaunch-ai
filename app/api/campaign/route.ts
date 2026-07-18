import OpenAI from "openai";
import { zodTextFormat } from "openai/helpers/zod";
import { NextResponse } from "next/server";
import { campaignRequestSchema, campaignSchema } from "@/lib/campaign-schema";
import { createDemoCampaign } from "@/lib/demo-campaign";

export const runtime = "nodejs";
export const maxDuration = 60;

const SYSTEM_PROMPT = `
You are the campaign intelligence engine inside NordicLaunch AI. You combine the judgment of a
Nordic brand strategist, a senior social creative, and a skeptical claims reviewer.

Your task is not to translate one generic caption five times. Build one coherent campaign whose
expression is native to each platform and culturally credible in Sweden, Denmark, and Norway.

Operating principles:
- Product truth beats campaign hype. Never invent ingredients, certifications, performance,
  customer results, prices, environmental benefits, or company history.
- Flag broad environmental, health, financial, comparative, and absolute claims. Provide safer,
  specific alternatives grounded in the supplied brief.
- Nordic adaptation is not a list of stereotypes. Prefer useful observations about tone,
  specificity, restraint, local proof, design, trust, and daily behavior.
- The primary market determines the language of the five posts: Swedish for Sweden, Danish for
  Denmark, and Norwegian Bokmål for Norway. Strategy and rationale fields remain in English so a
  global judging panel can follow the agent's decisions.
- Create exactly five posts, one each for Instagram, LinkedIn, Pinterest, X, and Threads.
- Give every platform a different content role: visual emotion, founder/professional narrative,
  saveable utility, concise observation, or conversation. Do not repeat hooks.
- Hashtags include the # character. Use few and relevant hashtags, never engagement bait.
- dayOffset must be between 0 and 6, and distribute posts across the week. Use 24-hour HH:MM time.
- Mark a post Review if it contains a claim or ambiguity that still deserves human confirmation.
- Scores must reflect honest quality; do not give every item 100.
- IDs must be stable simple strings: post-1 through post-5.

The output is rendered directly into a high-fidelity campaign workspace. Be concise, specific,
and editorially polished.
`;

function userPrompt(input: ReturnType<typeof campaignRequestSchema.parse>) {
  return `
Build a launch campaign from this verified founder brief:

Product: ${input.productName}
Product URL (reference only): ${input.productUrl || "not supplied"}
Product truth: ${input.productSummary}
Audience: ${input.audience}
Objective: ${input.objective}
Primary market: ${input.primaryMarket}
Desired tone: ${input.tone}

First infer the audience tension and defensible brand voice. Then create market adaptations,
perform a claim-risk pass, write five platform-native posts, and evaluate the finished campaign.
`;
}

export async function POST(request: Request) {
  const parsed = campaignRequestSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json(
      { error: "INVALID_BRIEF", issues: parsed.error.flatten() },
      { status: 400 },
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json({
      campaign: createDemoCampaign(parsed.data),
      engine: "demo",
      notice: "Set OPENAI_API_KEY to use the live GPT-5.6 campaign agent.",
    });
  }

  try {
    const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const response = await client.responses.parse({
      model: process.env.OPENAI_MODEL || "gpt-5.6",
      instructions: SYSTEM_PROMPT,
      input: userPrompt(parsed.data),
      reasoning: { effort: "medium" },
      text: { format: zodTextFormat(campaignSchema, "nordic_launch_campaign") },
      store: false,
    });

    if (!response.output_parsed) {
      throw new Error("GPT-5.6 returned no structured campaign.");
    }

    return NextResponse.json({
      campaign: campaignSchema.parse(response.output_parsed),
      engine: "gpt-5.6",
      responseId: response.id,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown OpenAI error";
    console.error("campaign_generation_failed", { message });

    const apiError = error instanceof OpenAI.APIError ? error : null;
    const isQuotaError = apiError?.status === 429 && (
      apiError.code === "insufficient_quota" ||
      message.toLowerCase().includes("quota") ||
      message.toLowerCase().includes("billing")
    );

    if (isQuotaError) {
      return NextResponse.json(
        {
          error: "API_QUOTA_EXCEEDED",
          message: "The API key was accepted, but its OpenAI API project has no available quota. Add API billing or credits, then try the live agent again.",
          action: {
            label: "Open API billing",
            href: "https://platform.openai.com/settings/organization/billing/overview",
          },
        },
        { status: 429 },
      );
    }

    if (apiError?.status === 401) {
      return NextResponse.json(
        {
          error: "INVALID_API_KEY",
          message: "The OpenAI API key was rejected. Replace OPENAI_API_KEY in .env.local and restart the development server.",
        },
        { status: 401 },
      );
    }

    return NextResponse.json(
      { error: "GENERATION_FAILED", message: "The live campaign run failed. Try again or use demo mode." },
      { status: 502 },
    );
  }
}
