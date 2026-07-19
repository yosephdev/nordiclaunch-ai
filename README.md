# NordicLaunch AI

**The autonomous campaign studio that helps products find their Nordic voice.**

NordicLaunch AI turns a verified founder brief into a culturally adapted launch strategy, claim-risk review, five platform-native posts, and a visual publishing calendar. It uses GPT‑5.6 as a campaign strategist, Nordic market adapter, social creative, and skeptical critic—not as a generic caption autocomplete.

![NordicLaunch campaign workspace](docs/campaign-workspace.png)

## Demo video

The repository includes a narrated 72-second Remotion demo and a matching 3:2 project thumbnail:

- [`docs/nordiclaunch-demo.mp4`](docs/nordiclaunch-demo.mp4)
- [`docs/nordiclaunch-thumbnail.png`](docs/nordiclaunch-thumbnail.png)

A guided male narration is included and disclosed as synthetic in the video. An OpenAI text-to-speech generator is provided for producing a more natural replacement. To regenerate the voice clips or edit the video locally:

```bash
npm run voiceover:generate
npm run video:studio
npm run video:render
npm run video:thumbnail
```

The video is implemented entirely in React under [`remotion/`](remotion/), without copyrighted music or external stock assets. The scene-aligned narration and recording notes live in [`docs/DEMO_VIDEO_SCRIPT.md`](docs/DEMO_VIDEO_SCRIPT.md).

## Why it exists

Most social tools translate the same caption and resize the same creative. That misses the hard part of entering a market: what should be said, what should not be claimed, and how the story should change by culture and platform.

NordicLaunch starts from product truth. It makes the strategic decisions visible, adapts the positioning for Sweden, Denmark, and Norway, challenges risky language, and gives each social platform a distinct role in one coherent campaign.

## Working features

- Structured product, audience, market, objective, and tone brief
- Multi-stage campaign-agent loading experience
- GPT‑5.6 Responses API with strict Zod Structured Outputs
- Defensible brand voice and audience insight
- Swedish, Danish, and Norwegian market adaptations with a three-market comparison view
- Environmental/local-origin claim critic with safer alternatives
- Separate Instagram, LinkedIn, Pinterest, X, and Threads narratives
- Cultural-fit, platform-fit, and claim-safety evaluator scores
- Two-week visual calendar with drag-to-reschedule and manual post creation
- Editable post drawer with persistent copy changes, review state, and individual approval
- Campaign-wide approval with visible ready/review/approved counts
- Browser persistence via `localStorage`
- Deterministic, schema-valid demo engine when no API key is configured
- Responsive interface and keyboard-visible focus states

## GPT‑5.6 implementation

The live route is [`app/api/campaign/route.ts`](app/api/campaign/route.ts). It uses:

- OpenAI's Responses API
- `gpt-5.6` by default, configurable through `OPENAI_MODEL`
- medium reasoning effort
- `responses.parse(...)`
- `zodTextFormat(...)` for a strict `Campaign` contract
- `store: false`
- a purpose-built system prompt that separates verified product truth from creative inference

The output contract lives in [`lib/campaign-schema.ts`](lib/campaign-schema.ts). The same contract validates live model results and the deterministic demo, preventing a polished fallback from drifting away from the production API.

```mermaid
flowchart LR
  B[Founder brief] --> R[Next.js API route]
  R --> G[GPT-5.6 campaign strategist]
  G --> Z[Strict Zod structured output]
  Z --> C[Claim critic + evaluator]
  C --> M[Market adaptations]
  C --> P[Five platform narratives]
  M --> UI[Campaign workspace]
  P --> UI
  UI --> CAL[Drag-and-drop calendar]
```

OpenAI currently recommends GPT‑5.6 for production API use and supports Structured Outputs through the Responses API. See the [official model documentation](https://developers.openai.com/api/docs/models/gpt-5.6-sol).

## How I used Codex

I used Codex as an engineering collaborator throughout Build Week. It accelerated the project by helping me narrow a broad nine-platform SaaS concept into a focused, judgeable product; define the strict `Campaign` contract; implement the Next.js workspace and Responses API route; diagnose SDK and build issues; add contract tests; and verify the final browser interactions and demo render.

I made the key product decisions: enter the Work & Productivity track, make Nordic campaign judgment the differentiator, expose claim risks and platform rationales, avoid pretending to publish to social networks, and include a clearly labeled deterministic demo path for reliable judging.

Codex contributed to product shaping, implementation, debugging, testing, and presentation. GPT‑5.6 contributes at runtime as the campaign strategist, Nordic market adapter, platform-native writer, and claim critic. Together they enabled the final experience, while the product direction and tradeoffs remained my decisions.

## Run locally

Requirements:

- Node.js 20+
- npm
- An OpenAI API key for live generation

```bash
npm install
copy .env.example .env.local
npm run dev
```

Add your key to `.env.local`:

```env
OPENAI_API_KEY=your_key_here
OPENAI_MODEL=gpt-5.6
```

Open [http://localhost:3000](http://localhost:3000).

Without `OPENAI_API_KEY`, the application deliberately runs a complete deterministic campaign through the same schema. The top-right engine badge says **Demo engine** or **GPT‑5.6 live**, so the execution path is never misrepresented.

## Test and build

```bash
npm test
npm run build
```

The tests verify brief validation, unsafe/empty input rejection, demo/live schema parity, platform uniqueness, copy edits, manual post creation, individual approval, and campaign-wide approval.

## Judge test path

1. Open the app; the seeded Norrsken Oat brief is ready.
2. Select a tone and click **Build my Nordic launch**.
3. Inspect the audience truth, brand voice, Nordic signals, and claim warnings.
4. Switch SE/DK/NO in Market Adaptation.
5. Compare all three markets, then open a calendar card to edit and approve its copy.
6. Add a post in week two, drag it to another day, and approve the full campaign.
7. Refresh to confirm persistence, then click **New campaign** to try another brief.

No login, payment, or third-party social account is required for evaluation.

## Design decisions

- **No fake social publishing:** the contest slice stops at approval/scheduling rather than simulating successful third-party posts.
- **No generic translations:** platform roles and market adaptations are explicit in the model prompt and output schema.
- **No invisible claims magic:** risks and safer language are shown to the user.
- **No fragile demo dependency:** deterministic mode gives judges a complete path when a private API key is unavailable.
- **No trademark icon package:** neutral product icons represent channels, keeping the product visual system original.
- **No database for the vertical slice:** local persistence keeps setup immediate; the production blueprint already defines the multi-tenant queue/database architecture.

## Repository map

```text
app/
  api/campaign/route.ts        GPT-5.6 Responses API route
  globals.css                  responsive Nordic visual system
  layout.tsx
  page.tsx
components/
  brand-mark.tsx
  campaign-studio.tsx          product, calendar, DnD, drawers, persistence
lib/
  campaign-schema.ts           request and structured-output contracts
  demo-campaign.ts             deterministic contract-valid judge path
  campaign-schema.test.ts
docs/
  DEMO_VIDEO_SCRIPT.md
  campaign-brief.png
  campaign-workspace.png
  nordiclaunch-demo.mp4
  nordiclaunch-thumbnail.png
remotion/
  index.ts                     Remotion entry point
  root.tsx                     video and thumbnail compositions
  video.tsx                    seven-scene animated product story
scripts/
  generate-voiceover.mjs      scene-aligned OpenAI narration generator
public/voiceover/
  *.mp3                       generated narration clips
```

## Production path after Build Week

The hackathon build becomes the intelligence/composer layer of the Swedish-first social SaaS. Next milestones are authenticated workspaces, PostgreSQL persistence, reliable scheduled jobs, approved social OAuth adapters, customer brand memory, real analytics, and Swedish payments.

## License

MIT © 2026 Yoseph Berhane Gebremedhin
