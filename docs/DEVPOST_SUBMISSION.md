# Devpost Submission Draft

## Project name

NordicLaunch AI

## Tagline

The autonomous campaign studio that helps products find their Nordic voice.

## Track

Work & Productivity

## Short description

NordicLaunch AI turns one verified product brief into a culturally adapted Nordic launch strategy, claim-risk review, five platform-native social narratives, and a visual campaign calendar. GPT‑5.6 makes the strategic decisions visible instead of hiding behind a generic “AI caption” button.

## Inspiration

Launching in a new market is not a translation problem. It is a judgment problem.

Most social-media tools take one caption, shorten it, translate it, and distribute it everywhere. For Nordic audiences, that often produces exaggerated claims, imported marketing clichés, and five posts that sound exactly the same.

We wanted to build the missing intelligence layer: a campaign partner that starts from product truth, understands the communication norms of Sweden, Denmark, and Norway, challenges risky claims, and knows that a LinkedIn founder story should not read like an Instagram caption.

## What it does

A founder enters the product facts, audience, primary market, objective, and desired tone. NordicLaunch then:

1. infers the defensible audience insight and brand voice;
2. identifies the Nordic communication signals that fit the product;
3. adapts the positioning for Sweden, Denmark, and Norway;
4. flags environmental and origin claims that need evidence;
5. creates distinct content roles for Instagram, LinkedIn, Pinterest, X, and Threads;
6. runs a critic pass and scores cultural fit, platform fit, and claim safety;
7. places the finished posts on a drag-and-drop launch calendar;
8. explains why every post belongs on its platform.

## How we built it

NordicLaunch is a Next.js and TypeScript application built with Codex. The live campaign endpoint uses OpenAI's Responses API with GPT‑5.6, medium reasoning effort, and strict Structured Outputs generated from Zod.

The `Campaign` contract covers strategy, audience insight, brand voice, market adaptations, claim risks, five platform posts, rationales, visual directions, scheduling metadata, and evaluator scores. Live and deterministic demo results are validated by the same schema.

The visual workspace is an original responsive interface built with React and CSS. `@dnd-kit` powers calendar rescheduling, while browser storage preserves the campaign for a frictionless judge experience.

## How we used Codex

Codex was our product architect, implementation partner, reviewer, and QA operator. It helped us reduce a broad nine-network SaaS into a prize-oriented vertical slice, verified the current GPT‑5.6 SDK surface, wrote the campaign contract and application, compiled against the real installed types, diagnosed build failures, ran tests, launched the app, and performed browser-level visual and interaction checks.

The key founder decisions remained human: enter Work & Productivity, make Nordic judgment the differentiator, show claim risk instead of hiding it, and avoid fake social-publishing success.

## Challenges

The hardest design problem was making AI judgment visible. A single generated caption would not demonstrate why GPT‑5.6 was necessary. We designed the result as a chain of connected artifacts—audience truth, cultural signals, claims, adaptations, platform roles, and evaluator scores—while keeping the experience fast enough for a three-minute demo.

The second challenge was reliability. Judges should not be blocked by a private API credential or temporary model issue, but a fallback must never impersonate the live model. We built a deterministic campaign that conforms to the same schema and clearly labels the active engine.

## Accomplishments

- A coherent end-to-end product, not a prompt playground
- GPT‑5.6 at the center of the runtime experience
- Five meaningfully different platform narratives from one campaign strategy
- Market adaptation that goes beyond literal translation
- A side-by-side market comparison that makes cultural choices judgeable
- A transparent claim critic with safer language
- Strict structured output and schema-valid fallback
- Production build, automated tests, and browser-level QA
- A two-week calendar with manual post creation, persistent copy editing, drag-to-reschedule, post approval, and campaign sign-off

## What we learned

Localization quality improves when the model is asked to reason about product truth and audience behavior before it writes copy. Platform quality improves when each network receives an explicit campaign role. Trust improves when the model exposes uncertainty and safer alternatives rather than silently rewriting risky claims.

## What's next

NordicLaunch becomes the intelligence layer of a Swedish-first social SaaS: authenticated workspaces, brand memory, approved social integrations, reliable scheduling, performance analytics, team approvals, Swedish payments, and EU-hosted customer data. Sweden is the beachhead; the Nordic markets follow, then the product expands globally.

## Testing instructions

1. Open the demo URL.
2. Use the seeded Norrsken Oat brief and click **Build my Nordic launch**.
3. Switch market tabs, inspect claim warnings, and open calendar posts.
4. Drag any post to another day.
5. Click **New campaign** to test a custom product.

No account or payment is required.

## Submission checklist

- Demo URL: `https://nordiclaunch-ai.vercel.app/`
- Repository URL: `https://github.com/yosephdev/nordiclaunch-ai`
- YouTube video: `https://www.youtube.com/watch?v=MBX1yDLxz2M`
- Codex `/feedback` Session ID: `019f73b1-8b67-7f31-9926-79388178e5aa`
