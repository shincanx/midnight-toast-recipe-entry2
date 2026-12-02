// Midnight Garlic-Parmesan Crunch Toast
// Entry 2 for "The Midnight Toast Recipe Contest" (make.fun).
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt and prints it.
// Gate: entry.txt must be 1-600 UTF-8 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "MIDNIGHT GARLIC-PARMESAN CRUNCH TOAST",
  "1 slice sourdough; 1 tbsp butter, 1 garlic clove, 2 tbsp grated parmesan, pinch of chilli flakes. Garlic bread's midnight cousin \u2014 salty, bubbling, ready in 3 minutes.",
  "0:00 Mash the garlic into the soft butter until smooth.",
  "0:01 Spread thick on the bread, right to the edges.",
  "0:02 Shower with parmesan and chilli flakes.",
  "0:03 Grill 2\u20133 min until the cheese bubbles and the edges turn deep gold and crisp. Eat at once, over the sink.",
].join("\n");

const len = [...RECIPE].length;
if (len < 1 || len > 600) {
  throw new Error(`recipe length ${len} is outside the 1-600 character gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(RECIPE);
console.log(`\n[ok] ${len} characters -> ${join(outDir, "entry.txt")}`);
