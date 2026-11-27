// Voix off ElevenLabs avec horodatages mot par mot.
import { writeFileSync } from "node:fs";
const VOICE = process.env.VOICE_ID ?? "TX3LPaxmHKxFdv7VOQHJ"; // Liam — énergique (voix de base)
const scenes = [{ id: "outro", text: "C'est pour ça qu'il faut toujours commander chez nous !" }];
const out = [];
for (const s of scenes) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy", "Content-Type": "application/json" },
    body: JSON.stringify({ text: s.text, model_id: "eleven_multilingual_v2", language_code: "fr",
      voice_settings: { stability: 0.35, similarity_boost: 0.8, style: 0.55, speed: 1.05 } }),
  });
  if (!r.ok) { console.error(s.id, r.status, await r.text()); process.exit(1); }
  const j = await r.json();
  writeFileSync(`public/vo/${s.id}.mp3`, Buffer.from(j.audio_base64, "base64"));
  const a = j.alignment; const words = []; let cur = null;
  a.characters.forEach((c, i) => {
    if (c === " ") { if (cur) words.push(cur); cur = null; return; }
    if (!cur) cur = { w: "", start: a.character_start_times_seconds[i] };
    cur.w += c; cur.end = a.character_end_times_seconds[i];
  });
  if (cur) words.push(cur);
  out.push({ id: s.id, text: s.text, duration: a.character_end_times_seconds.at(-1), words });
}
writeFileSync("src/voiceover.json", JSON.stringify(out, null, 1));
console.log(out.map((o) => [o.id, o.duration, o.words.map((w) => w.w + "@" + w.start.toFixed(2)).join(" ")]));
