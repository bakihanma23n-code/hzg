import { loadFont as loadAnton } from "@remotion/google-fonts/Anton";
import { loadFont as loadShrikhand } from "@remotion/google-fonts/Shrikhand";
import { loadFont as loadOutfit } from "@remotion/google-fonts/Outfit";

export const impact = loadAnton("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const brand = loadShrikhand("normal", { weights: ["400"], subsets: ["latin"] }).fontFamily;
export const body = loadOutfit("normal", { weights: ["500", "800"], subsets: ["latin"] }).fontFamily;

export const C = { cream: "#fff6ec", ink: "#2b1236", pink: "#ff3d7f", sun: "#ffc61a", mint: "#19c39a", sky: "#2e9bff" };
export const PRICES: Record<string, string> = {
  oursons: "2,40 €", sucettes: "3,90 €", boules: "2,20 €", guimauves: "2,90 €", papillotes: "3,20 €", acidules: "2,60 €",
};
