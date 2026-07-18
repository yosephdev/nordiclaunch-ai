# Codex Build Log

This document distinguishes Build Week work and records how Codex and GPT‑5.6 contributed to NordicLaunch AI.

## Work boundary

- **Hackathon submission period began:** 13 July 2026
- **Project implementation began:** 18 July 2026
- **Pre-existing code:** none
- **Pre-existing material:** a product-market concept and technical planning document
- **New during the submission period:** all application source code, design, OpenAI integration, structured-output schema, tests, screenshots, README, demo script, and Devpost submission copy

The full commit history should be retained when the repository is published. The primary Codex task's `/feedback` Session ID must be added to Devpost.

## Decision trail

### 1. Contest fit

The original idea was a broad Swedish social scheduler covering nine platforms, billing, analytics, and collaboration. Codex compared it with the four equally weighted judging criteria and identified two risks: weak novelty as a scheduler and impossible breadth before the deadline.

Founder decision: keep the commercial direction but enter a focused campaign-intelligence agent.

### 2. Product boundary

The contest product became:

> Product truth → Nordic strategy → claim critic → market adaptations → five platform-native narratives → visual calendar.

Deferred: authentication, subscriptions, nine OAuth integrations, analytics ingestion, and production queue infrastructure.

### 3. GPT‑5.6 role

Codex verified the current model family and implemented GPT‑5.6 through the Responses API. GPT‑5.6 performs four connected roles in a single structured campaign run:

1. campaign strategist;
2. cultural market adapter;
3. platform-native social creative;
4. skeptical claim critic and evaluator.

This is a runtime capability, not only a claim that AI helped write the code.

### 4. Technical implementation

Codex created:

- the Next.js 16 application;
- the original responsive visual system;
- the campaign brief and staged agent workflow;
- Zod request/output schemas;
- `responses.parse` + `zodTextFormat` integration;
- a schema-equivalent deterministic judge fallback;
- five platform cards, market tabs, risks and evaluator scores;
- `@dnd-kit` scheduling interactions;
- local persistence and interaction drawer;
- Vitest contract tests;
- production build and browser QA.

### 5. Verification trail

- `npm test`: 3 tests passed.
- `npm run build`: Next.js production build passed.
- Browser smoke test: page title and seeded brief verified.
- Generation test: Campaign Ready state, five calendar cards, and two risk rows verified.
- Interaction test: post drawer opened and Danish market adaptation switched successfully.
- Responsive CSS includes desktop, tablet, and mobile breakpoints.

## Important implementation corrections

- The installed OpenAI SDK types were inspected to confirm `zodTextFormat`, `responses.parse`, and `output_parsed` rather than relying on memory.
- TypeScript was pinned to the current stable 5.9 line after an incompatible `latest` pre-release was installed.
- Trademarked social icons were removed because Lucide does not ship them and the contest video restricts unauthorized third-party marks.
- The deterministic demo is labeled and cannot be mistaken for a live GPT‑5.6 result.

## Submission evidence checklist

- [ ] Create/preserve dated git commits
- [ ] Add repository URL to Devpost
- [x] Add public demo URL and test instructions: `https://nordiclaunch-ai.vercel.app/`
- [x] Add public YouTube video under 3 minutes: `https://www.youtube.com/watch?v=MBX1yDLxz2M`
- [x] Run `/feedback` in this primary Codex task: `019f73b1-8b67-7f31-9926-79388178e5aa`
- [ ] Paste the returned Codex Session ID into Devpost
- [ ] Confirm the repository is public with a license, or share private access with the required judging addresses
- [ ] Verify all official rules again immediately before submission
