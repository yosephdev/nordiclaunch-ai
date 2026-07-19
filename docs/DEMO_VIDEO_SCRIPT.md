# Demo narration

The Remotion demo runs for 72 seconds. Its narration is split into seven clips so each line stays synchronized when scenes are edited or re-rendered.

## Scene script

| Time | Scene | Narration |
| --- | --- | --- |
| 0:00–0:05 | Problem | “Launching in a new market takes more than translation. It takes local judgment.” |
| 0:05–0:14 | Brief | “NordicLaunch starts with verified product facts, audience, market, and objective, so every campaign decision has a reliable foundation.” |
| 0:14–0:25 | Workflow | “GPT‑5.6 finds the audience tension, adapts the Nordic voice, challenges risky claims, and returns one structured, validated campaign.” |
| 0:25–0:38 | Markets | “One product truth becomes three distinct market expressions: calm provenance for Sweden, effortless ritual for Denmark, and quality-first language for Norway.” |
| 0:38–0:52 | Calendar | “The strategy then becomes five platform-native stories, each with its own role, rationale, and place on a drag-and-drop launch calendar.” |
| 0:52–1:02 | Critic | “Before publishing, the critic flags unsupported sustainability claims, asks for evidence, and suggests safer language the brand can defend.” |
| 1:02–1:12 | Close | “One product truth. Three Nordic markets. Five native stories. Built with Codex and GPT‑5.6. NordicLaunch: launch locally, and sound like you belong.” |

## Generate the voice clips

1. Add `OPENAI_API_KEY` to `.env.local`, `.env`, or your shell environment.
2. Run `npm run voiceover:generate`.
3. Preview the result with `npm run video:studio`.
4. Render the narrated video with `npm run video:render`.

The included clips make the video renderable immediately. The generator replaces them with OpenAI narration using `gpt-4o-mini-tts` and the `marin` voice by default. Set `OPENAI_TTS_MODEL` or `OPENAI_TTS_VOICE` to override either value. Generated clips are written to `public/voiceover/` and are included automatically by Remotion.

The closing frame identifies the narration as synthetic. Keep that disclosure in any published edit.
