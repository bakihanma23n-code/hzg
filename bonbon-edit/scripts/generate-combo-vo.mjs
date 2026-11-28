// Voix off de la règle 3 du combo (même voix que la vidéo gentleman : Brian).
import { writeFileSync } from "node:fs";
const VOICE = "nPczCjzI2devNBz1zQrb";
const text = "Trois. Il ne fait jamais créer son site ailleurs que chez The Noblesse.";
const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
  method: "POST",
  headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy", "Content-Type": "application/json" },
  body: JSON.stringify({ text, model_id: "eleven_multilingual_v2", language_code: "fr", voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.35, speed: 1.0 } }),
});
if (!r.ok) { console.error(r.status, await r.text()); process.exit(1); }
const j = await r.json();
writeFileSync("public/combo/r3.mp3", Buffer.from(j.audio_base64, "base64"));
const a = j.alignment; const words = []; let cur = null;
a.characters.forEach((c, i) => {
  if (c === " ") { if (cur) words.push(cur); cur = null; return; }
  if (!cur) cur = { w: "", start: a.character_start_times_seconds[i] };
  cur.w += c; cur.end = a.character_end_times_seconds[i];
});
if (cur) words.push(cur);
writeFileSync("src/combo-r3.json", JSON.stringify({ id: "r3", text, duration: a.character_end_times_seconds.at(-1), words }, null, 1));
console.log(words.map((w) => w.w + "@" + w.start.toFixed(2)).join(" "));
