# Devpost Form Answers

Copy these fields directly into the OpenAI Build Week project form.

## Project overview

### Project name

NordicLaunch AI

### Elevator pitch

Turn one product truth into a culturally adapted, claim-safe Nordic campaign—strategy, five platform-native posts, and a visual launch calendar powered by GPT‑5.6.

### Thumbnail

Upload `docs/nordiclaunch-thumbnail.png`. It is a 1500×1000 PNG in Devpost's recommended 3:2 ratio and is below the 5 MB limit.

## Project details

### Track

Work & Productivity

### Inspiration

Launching in a new market is not a translation problem. It is a judgment problem. Most social tools translate one caption and distribute it everywhere, producing imported marketing clichés, risky claims, and posts that all sound the same. We built the missing intelligence layer: a campaign partner that starts from product truth, understands Swedish, Danish, and Norwegian communication norms, challenges unsupported claims, and gives every platform a distinct role.

### What it does

NordicLaunch AI turns a founder's verified product brief into a complete Nordic launch campaign. It identifies the audience tension and brand voice, adapts the positioning for Sweden, Denmark, and Norway, flags environmental and origin claims that need evidence, creates native content for Instagram, LinkedIn, Pinterest, X, and Threads, scores cultural fit and claim safety, and places every post on a drag-and-drop visual calendar. Every output includes a rationale so users can see why the AI made each decision.

### How we built it

NordicLaunch is a Next.js, React, and TypeScript application created with Codex. Its campaign endpoint uses OpenAI's Responses API with GPT‑5.6, medium reasoning effort, and strict Structured Outputs generated from Zod. The shared campaign schema covers strategy, market adaptations, claim risks, five platform narratives, scheduling metadata, and evaluator scores. `@dnd-kit` powers calendar rescheduling, browser storage preserves judge progress, and Remotion generates the submission video and thumbnail directly from React. A clearly labeled deterministic engine exercises the same schema when no private API key is available.

### Challenges we ran into

The hardest problem was making AI judgment visible. A single generated caption would not demonstrate why a frontier reasoning model was useful. We designed one connected chain of artifacts—product truth, audience tension, cultural signals, claim review, market adaptations, platform roles, and evaluator scores—without making the workflow feel slow. We also needed a reliable judge path that did not depend on a private credential, while never pretending a fallback was a live model response.

### Accomplishments that we're proud of

- A coherent end-to-end product rather than a prompt playground
- Three culturally distinct market adaptations from one defensible product truth
- Five genuinely different platform narratives with visible rationales
- A skeptical claim critic with safer alternatives and evaluation scores
- Strict, schema-validated GPT‑5.6 output and an honest deterministic judge path
- A polished drag-and-drop campaign calendar
- An original 72-second Remotion demo and matching Devpost thumbnail
- Passing production build, automated tests, dependency audit, and visual QA

### What we learned

Localization improves when the model reasons about product truth and audience behavior before writing copy. Platform quality improves when each network receives an explicit campaign role. Trust improves when uncertainty, evidence gaps, and safer alternatives are visible instead of silently rewritten. We also learned that a narrow, deeply integrated agent workflow is more compelling than a broad prototype full of simulated integrations.

### What's next

NordicLaunch will become the intelligence layer of a Swedish-first social SaaS: authenticated workspaces, persistent brand memory, approved social integrations, reliable scheduling queues, performance analytics, team approvals, Swedish payments, and EU-hosted customer data. Sweden is the beachhead, the Nordic markets follow, and the platform can then expand globally.

## Additional information

### Built with

Next.js, React, TypeScript, OpenAI Responses API, GPT‑5.6, Zod Structured Outputs, dnd-kit, Remotion, Vitest, Codex

### Testing instructions

1. Open the public demo; the seeded Norrsken Oat brief is ready.
2. Click **Build my Nordic launch**.
3. Inspect the audience truth, Nordic signals, and claim warnings.
4. Switch between SE, DK, and NO market adaptations.
5. Open a calendar card to view its platform rationale.
6. Drag a post to another day and refresh to confirm persistence.
7. Click **New campaign** to try another product.

No account, payment, or social connection is required.

### URLs to add before submission

- Live demo: `https://nordiclaunch-ai.vercel.app/`
- Repository: `https://github.com/yosephdev/nordiclaunch-ai`
- YouTube demo: `https://www.youtube.com/watch?v=MBX1yDLxz2M`
- Codex feedback session ID: `019f73b1-8b67-7f31-9926-79388178e5aa`

### Suggested submission tags

AI agents, productivity, marketing, localization, social media, Nordic, GPT‑5.6, Codex
