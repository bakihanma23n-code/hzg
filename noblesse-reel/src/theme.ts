import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";

export const serif = loadPlayfair("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;
loadPlayfair("italic", { weights: ["400", "700"], subsets: ["latin"] });
export const display = loadCinzel("normal", { weights: ["400", "700"], subsets: ["latin"] }).fontFamily;

export const C = {
  bg: "#070605",
  ivory: "#f3ece0",
  gold: "#d4a94f",
  goldLight: "#f6e3a1",
  goldDark: "#8a6424",
};
