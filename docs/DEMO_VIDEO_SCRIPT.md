# Demo narration

The Remotion demo runs for 72 seconds. Its narration is split into seven clips so each line stays synchronized when scenes are edited or re-rendered.

## Scene script

| Time | Scene | Narration |
| --- | --- | --- |
| 0:00–0:05 | Introduction | “Let me show you how NordicLaunch turns one product brief into a complete Nordic campaign.” |
| 0:05–0:14 | Enter the brief | “I start with the product truth, audience, launch market, and objective. Then I click Build my Nordic launch.” |
| 0:14–0:25 | Run the campaign | “Now GPT‑5.6 reads the brief, finds the audience tension, adapts the voice, checks risky claims, and assigns each platform a role.” |
| 0:25–0:38 | Compare markets | “Here I compare the market versions. Sweden leads with calm local provenance, Denmark with an effortless coffee ritual, and Norway with quality proof.” |
| 0:38–0:52 | Review and schedule | “Next I review the five platform posts. Instagram builds the ritual, LinkedIn tells the founder story, and each card can be opened or dragged to reschedule.” |
| 0:52–1:02 | Check claims | “Before approval, I check Claim Watch. It flags unsupported sustainability language, explains the risk, and gives me a safer alternative.” |
| 1:02–1:12 | Result | “That’s the complete flow: one verified brief, three Nordic markets, five platform-ready stories, and a campaign calendar built with Codex and GPT‑5.6.” |

## Generate the voice clips

1. Add `OPENAI_API_KEY` to `.env.local`, `.env`, or your shell environment.
2. Run `npm run voiceover:generate`.
3. Preview the result with `npm run video:studio`.
4. Render the narrated video with `npm run video:render`.

The included clips use a male presenter voice and make the video renderable immediately. The generator replaces them with OpenAI narration using `gpt-4o-mini-tts` and the male `cedar` voice by default. Set `OPENAI_TTS_MODEL` or `OPENAI_TTS_VOICE` to override either value. Generated clips are written to `public/voiceover/` and are included automatically by Remotion.

The closing frame identifies the narration as synthetic. Keep that disclosure in any published edit.
