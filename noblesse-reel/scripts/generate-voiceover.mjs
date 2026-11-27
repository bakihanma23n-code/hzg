// Génère la voix off ElevenLabs + horodatages mot par mot pour chaque scène.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
const VOICE = process.env.VOICE_ID ?? "nPczCjzI2devNBz1zQrb"; // Brian — Deep, Resonant (premade)
const scenes = JSON.parse(readFileSync("scripts/scenes.json", "utf8"));
const previous = existsSync("src/voiceover.json") ? JSON.parse(readFileSync("src/voiceover.json", "utf8")) : [];
const out = [];
for (const s of scenes) {
  // Réutilise une prise existante si le texte n'a pas changé (FORCE=1 pour tout régénérer)
  const old = previous.find((p) => p.id === s.id && p.text === s.text);
  if (old && existsSync(`public/vo/${s.id}.mp3`) && !process.env.FORCE) { out.push(old); console.log(s.id, "réutilisé"); continue; }
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy", "Content-Type": "application/json" },
    body: JSON.stringify({ text: s.text, model_id: "eleven_multilingual_v2", language_code: "fr",
      voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.35, speed: 1.0 } }),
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
  console.log(s.id, out.at(-1).duration.toFixed(2) + "s");
}
writeFileSync("src/voiceover.json", JSON.stringify(out, null, 1));
