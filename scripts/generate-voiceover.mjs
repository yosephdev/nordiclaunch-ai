import {existsSync, mkdirSync, readFileSync, writeFileSync} from "node:fs";
import {dirname, resolve} from "node:path";
import {fileURLToPath} from "node:url";
import OpenAI from "openai";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const loadLocalEnvironment = () => {
  for (const filename of [".env.local", ".env"]) {
    const path = resolve(root, filename);
    if (!existsSync(path)) continue;

    for (const line of readFileSync(path, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/i);
      if (!match || process.env[match[1]]) continue;
      process.env[match[1]] = match[2].replace(/^(['"])(.*)\1$/, "$2");
    }
  }
};

loadLocalEnvironment();

if (!process.env.OPENAI_API_KEY) {
  throw new Error("Set OPENAI_API_KEY in .env.local, .env, or your shell before generating narration.");
}

const scenes = [
  ["01-problem.mp3", "Launching in a new market takes more than translation. It takes local judgment."],
  ["02-brief.mp3", "NordicLaunch starts with verified product facts, audience, market, and objective, so every campaign decision has a reliable foundation."],
  ["03-workflow.mp3", "GPT-5.6 finds the audience tension, adapts the Nordic voice, challenges risky claims, and returns one structured, validated campaign."],
  ["04-markets.mp3", "One product truth becomes three distinct market expressions: calm provenance for Sweden, effortless ritual for Denmark, and quality-first language for Norway."],
  ["05-calendar.mp3", "The strategy then becomes five platform-native stories, each with its own role, rationale, and place on a drag-and-drop launch calendar."],
  ["06-critic.mp3", "Before publishing, the critic flags unsupported sustainability claims, asks for evidence, and suggests safer language the brand can defend."],
  ["07-close.mp3", "One product truth. Three Nordic markets. Five native stories. Built with Codex and GPT-5.6. NordicLaunch: launch locally, and sound like you belong."],
];

const client = new OpenAI({apiKey: process.env.OPENAI_API_KEY});
const outputDirectory = resolve(root, "public", "voiceover");
mkdirSync(outputDirectory, {recursive: true});

const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts";
const voice = process.env.OPENAI_TTS_VOICE || "marin";
const instructions = [
  "Speak as a warm, assured product narrator in neutral international English.",
  "Use calm Nordic restraint, crisp diction, and a natural conversational pace.",
  "Avoid salesy enthusiasm, dramatic acting, and background sounds.",
  "Pronounce NordicLaunch as Nordic Launch and GPT-5.6 as G P T five point six.",
].join(" ");

for (const [filename, input] of scenes) {
  const response = await client.audio.speech.create({
    model,
    voice,
    input,
    instructions,
    response_format: "mp3",
    speed: 1,
  });

  writeFileSync(resolve(outputDirectory, filename), Buffer.from(await response.arrayBuffer()));
  console.log(`Generated ${filename}`);
}

console.log(`Narration ready in ${outputDirectory}`);
