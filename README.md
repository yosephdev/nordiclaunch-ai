# NordicLaunch AI

**The autonomous campaign studio that helps products find their Nordic voice.**

NordicLaunch AI turns a verified founder brief into a culturally adapted launch strategy, claim-risk review, five platform-native posts, and a visual publishing calendar. It uses GPT‑5.6 as a campaign strategist, Nordic market adapter, social creative, and skeptical critic—not as a generic caption autocomplete.

![NordicLaunch campaign workspace](docs/campaign-workspace.png)

## Demo video

The repository includes a 72-second, caption-led Remotion demo and a matching 3:2 Devpost thumbnail:

- [`docs/nordiclaunch-demo.mp4`](docs/nordiclaunch-demo.mp4)
- [`docs/nordiclaunch-thumbnail.png`](docs/nordiclaunch-thumbnail.png)

Reproduce or edit them locally:

```bash
npm run video:studio
npm run video:render
npm run video:thumbnail
```

The video is implemented entirely in React under [`remotion/`](remotion/), without copyrighted music or external stock assets.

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

## How Codex accelerated the build

The project was created during OpenAI Build Week in a single primary Codex task. Codex was used as an active engineering collaborator for:

- turning a broad nine-network SaaS specification into a contest-sized vertical slice;
- verifying current GPT‑5.6 and Responses API capabilities against official documentation;
- defining the campaign domain and strict structured-output contract;
- implementing the Next.js product, interaction system, API route, responsive visual design, and tests;
- compiling against the installed OpenAI SDK types instead of guessing the API surface;
- catching and fixing package/API incompatibilities through production builds;
- launching the app and performing browser-level visual and interaction QA;
- preparing the Devpost submission narrative and timed demo script.

The founder retained the key product decisions: keep the real Swedish SaaS strategy, reposition it as a Nordic campaign-intelligence agent, prioritize visible judgment over connector breadth, and preserve a path from hackathon prototype to commercial product.

See [`docs/CODEX_BUILD_LOG.md`](docs/CODEX_BUILD_LOG.md) for the hackathon work boundary and implementation evidence. The Devpost submission will also include the required `/feedback` Codex Session ID from this task.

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
  CODEX_BUILD_LOG.md
  DEVPOST_SUBMISSION.md
  DEMO_VIDEO_SCRIPT.md
  campaign-brief.png
  campaign-workspace.png
  nordiclaunch-demo.mp4
  nordiclaunch-thumbnail.png
remotion/
  index.ts                     Remotion entry point
  root.tsx                     video and thumbnail compositions
  video.tsx                    seven-scene animated product story
```

## Production path after Build Week

The hackathon build becomes the intelligence/composer layer of the Swedish-first social SaaS. Next milestones are authenticated workspaces, PostgreSQL persistence, reliable scheduled jobs, approved social OAuth adapters, customer brand memory, real analytics, and Swedish payments. The full CTO blueprint is available alongside the project as `PROJECT_PLAN_SWEDISH_SOCIAL_SAAS.md`.

## License

MIT © 2026 Yoseph Berhane Gebremedhin
