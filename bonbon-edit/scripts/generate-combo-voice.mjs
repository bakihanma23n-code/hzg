// Régénère toute la voix off de la vidéo combinée avec une voix donnée.
// Usage : VOICE_ID=... node scripts/generate-combo-voice.mjs   (voix par défaut : Adam)
import { writeFileSync } from "node:fs";
const VOICE = process.env.VOICE_ID ?? "JBFqnCBsd6RMkjVDRZzb"; // George — chaude, posée (choisie par le client)
const LINES = [
  { id: "hook", file: "hook", text: "Un vrai gentleman ne fait jamais ces trois choses." },
  { id: "r1", file: "r1", text: "Un. Il ne hausse jamais la voix. Le calme, c'est le pouvoir." },
  { id: "r2", file: "r2", text: "Deux. Il ne promet rien qu'il ne peut pas tenir. Sa parole vaut de l'or." },
  { id: "r3", file: "r3", text: "Trois. Il ne fait jamais créer son site ailleurs que chez The Noblesse." },
  { id: "outro", file: "site", text: "Et c'est pour ça qu'il faut toujours commander chez nous. Le lien est en bio." },
];
const out = [];
for (const l of LINES) {
  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}/with-timestamps?output_format=mp3_44100_128`, {
    method: "POST",
    headers: { "xi-api-key": process.env.ELEVENLABS_API_KEY ?? "proxy", "Content-Type": "application/json" },
    body: JSON.stringify({ text: l.text, model_id: "eleven_multilingual_v2", language_code: "fr",
      voice_settings: { stability: 0.5, similarity_boost: 0.85, style: 0.4, speed: 1.15 } }),
  });
  if (!r.ok) { console.error(l.id, r.status, await r.text()); process.exit(1); }
  const j = await r.json();
  writeFileSync(`public/combo/${l.file}.mp3`, Buffer.from(j.audio_base64, "base64"));
  const a = j.alignment; const words = []; let cur = null;
  a.characters.forEach((c, i) => {
    if (c === " ") { if (cur) words.push(cur); cur = null; return; }
    if (!cur) cur = { w: "", start: a.character_start_times_seconds[i] };
    cur.w += c; cur.end = a.character_end_times_seconds[i];
  });
  if (cur) words.push(cur);
  out.push({ id: l.id, text: l.text, duration: a.character_end_times_seconds.at(-1), words });
  console.log(l.id, out.at(-1).duration.toFixed(2) + "s", words.length, "mots");
}
writeFileSync("src/combo-voiceover.json", JSON.stringify(out, null, 1));
