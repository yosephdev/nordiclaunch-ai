import type { Campaign, CampaignRequest } from "./campaign-schema";

const platformContent = {
  Instagram: {
    hook: "Havre från västkusten. Skum som håller hela vägen.",
    caption:
      "Möt Norrsken Oat — vår baristadryck gjord på svensk havre för mjukt skum, rund smak och lugnare kaffestunder. Utvecklad i Göteborg, redo för din första kopp.",
    rationale:
      "Instagram leads with sensory language and place identity, then earns attention with a restrained product reveal.",
    visualDirection:
      "Soft Nordic morning light, cobalt cup, natural oak surface, generous negative space; no generic farm imagery.",
    hashtags: ["#svenskhavre", "#kaffestund", "#göteborg", "#norrskenoat"],
  },
  LinkedIn: {
    hook: "Varför vi byggde ännu en havredryck — i Göteborg.",
    caption:
      "Det började inte med en trendrapport. Det började med en kopp kaffe som förtjänade bättre skum. Vi kombinerade svensk havre, en kort ingredienslista och baristatestning i Göteborg. Resultatet är Norrsken Oat — lanserad för caféer och hemmabaristor som uppskattar genomtänkta detaljer.",
    rationale:
      "LinkedIn uses a founder narrative and product-development credibility instead of consumer-style hype.",
    visualDirection:
      "Founder and barista at a stainless counter, candid documentary crop, subtle product pack in foreground.",
    hashtags: ["#foodinnovation", "#svenskt", "#produktutveckling"],
  },
  Pinterest: {
    hook: "Så får du silkeslent havreskum hemma",
    caption:
      "Tre enkla steg till café-känsla hemma: kyl drycken, lufta kort och rulla kannan tills ytan blir blank. Spara guiden till nästa långfrukost.",
    rationale:
      "Pinterest is save-first and evergreen, so the post delivers a practical ritual rather than a launch announcement.",
    visualDirection:
      "Vertical 2:3 instructional still life with three numbered steps, cream background and cobalt typographic accents.",
    hashtags: ["#kaffeguide", "#havredryck", "#hemmabarista"],
  },
  X: {
    hook: "Svensk havre. Göteborgskt tålamod. Riktigt bra skum.",
    caption:
      "Vi gjorde 47 skumtester för att få kopp nummer 48 att kännas självklar. Norrsken Oat lanseras idag.",
    rationale:
      "X rewards a compact, specific fact and a line with rhythm; unnecessary launch adjectives were removed.",
    visualDirection:
      "Close crop of microfoam texture with a tiny test-card annotation: batch 48.",
    hashtags: ["#norrskenoat"],
  },
  Threads: {
    hook: "Okej, hur många skumtester är för många skumtester?",
    caption:
      "Vi slutade räkna vid 47. På försök 48 satt den: blank, mjuk och stadig nog för den där första långsamma koppen. Hej från Norrsken Oat 👋",
    rationale:
      "Threads uses an open conversational question and a behind-the-scenes detail that invites replies.",
    visualDirection:
      "Unpolished phone-shot carousel: failed foam, team note, final cup. Authentic rather than campaign-perfect.",
    hashtags: [],
  },
} as const;

export function createDemoCampaign(brief: CampaignRequest): Campaign {
  const posts = Object.entries(platformContent).map(([platform, content], index) => ({
    id: `post-${index + 1}`,
    platform: platform as keyof typeof platformContent,
    dayOffset: [0, 1, 3, 5, 6][index],
    time: ["09:15", "08:10", "19:30", "11:45", "17:20"][index],
    ...content,
    hashtags: [...content.hashtags],
    status: platform === "X" ? ("Review" as const) : ("Ready" as const),
    score: [94, 91, 89, 86, 92][index],
  }));

  return {
    campaignName: `${brief.productName}: den lugna lanseringen`,
    oneLineStrategy:
      "Turn product restraint into the campaign advantage: local proof, useful rituals and platform-native stories instead of louder sustainability claims.",
    audienceInsight:
      "The audience does not need another promise to save the planet. They respond to credible local detail, beautiful daily rituals and evidence they can verify.",
    brandVoice: ["Warm, never folksy", "Specific over superlative", "Quietly confident", "Design-aware"],
    nordicSignals: [
      "Lead with locality, not nationalism",
      "Show the ritual before the product pitch",
      "Prefer understatement to urgency",
      "Use proof instead of green claims",
    ],
    risks: [
      {
        level: "medium",
        label: "Environmental claim",
        explanation: "‘Sustainable’ is too broad without a defined comparison or substantiation.",
        saferAlternative: "Describe the Swedish oats and recyclable pack separately, with a link to supporting details.",
      },
      {
        level: "low",
        label: "Local-origin ambiguity",
        explanation: "Developed in Gothenburg does not necessarily mean every ingredient is Swedish.",
        saferAlternative: "Say ‘developed in Gothenburg with Swedish oats’ rather than ‘100% Swedish’.",
      },
    ],
    markets: [
      {
        market: "Sweden",
        locale: "sv-SE",
        culturalNote: "Specific local provenance and calm confidence outperform launch hype.",
        adaptedTagline: "Svensk havre. Lugnare kaffestunder.",
      },
      {
        market: "Denmark",
        locale: "da-DK",
        culturalNote: "Make the design and café ritual feel effortless; avoid explaining hygge to Danes.",
        adaptedTagline: "Nordisk havre. Kaffe i eget tempo.",
      },
      {
        market: "Norway",
        locale: "nb-NO",
        culturalNote: "Keep it direct and practical, with quality proof ahead of lifestyle language.",
        adaptedTagline: "Svensk havre. Skum som holder.",
      },
    ],
    posts,
    evaluator: {
      culturalFit: 94,
      platformFit: 91,
      claimSafety: 96,
      summary:
        "The campaign is locally credible and meaningfully adapted by platform. One broad environmental phrase was replaced with verifiable product facts.",
    },
  };
}
