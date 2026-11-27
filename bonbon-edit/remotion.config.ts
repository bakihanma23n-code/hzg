import { existsSync } from "node:fs";
import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);

// Dans un environnement sans accès à remotion.media, utiliser le Chromium préinstallé.
const chrome = process.env.REMOTION_CHROME ?? "/opt/pw-browsers/chromium";
if (existsSync(chrome)) {
  Config.setBrowserExecutable(chrome);
}
