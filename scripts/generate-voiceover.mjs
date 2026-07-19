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
  ["01-problem.mp3", "Let me show you how NordicLaunch turns one product brief into a complete Nordic campaign."],
  ["02-brief.mp3", "I start with the product truth, audience, launch market, and objective. Then I click Build my Nordic launch."],
  ["03-workflow.mp3", "Now GPT-5.6 reads the brief, finds the audience tension, adapts the voice, checks risky claims, and assigns each platform a role."],
  ["04-markets.mp3", "Here I compare the market versions. Sweden leads with calm local provenance, Denmark with an effortless coffee ritual, and Norway with quality proof."],
  ["05-calendar.mp3", "Next I review the five platform posts. Instagram builds the ritual, LinkedIn tells the founder story, and each card can be opened or dragged to reschedule."],
  ["06-critic.mp3", "Before approval, I check Claim Watch. It flags unsupported sustainability language, explains the risk, and gives me a safer alternative."],
  ["07-close.mp3", "That's the complete flow: one verified brief, three Nordic markets, five platform-ready stories, and a campaign calendar built with Codex and GPT-5.6."],
];

const client = new OpenAI({apiKey: process.env.OPENAI_API_KEY});
const outputDirectory = resolve(root, "public", "voiceover");
mkdirSync(outputDirectory, {recursive: true});

const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts";
const voice = process.env.OPENAI_TTS_VOICE || "cedar";
const instructions = [
  "Speak as a confident male founder giving a live product demonstration in neutral international English.",
  "Sound conversational and action-oriented, as if you are pointing to each step on screen.",
  "Use calm Nordic restraint, crisp diction, and short natural pauses between actions.",
  "Avoid sounding like an advertisement, audiobook, or detached script reading.",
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
