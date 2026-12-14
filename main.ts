// The Product Photo Prompt Formula — make.fun entry.
//
// Writes the formula to $MAKEFUN_OUTPUT_DIR/entry.txt (default
// /output/entry.txt). Runs bare, Node standard library only, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `FORMULA (swap brackets only): Photorealistic studio e-commerce photo of [PRODUCT: name/material/color], centered, filling 85% of square frame, on [BACKGROUND: seamless color/surface], lit by [LIGHTING: source/direction/shadow], camera [ANGLE: height/degrees], [LENS: mm, f-stop], [STYLE: minimal/lifestyle/editorial]; true color, crisp label/texture, soft contact shadow, no hands/props/clutter/warped text.
EXAMPLE: Photorealistic studio e-commerce photo of matte sage ceramic mug, centered, filling 85% of square frame, on seamless warm-white sweep, lit by large softbox upper-left, soft shadow right, camera 45-degree three-quarter, slightly above, 85mm, f/8, minimal catalog style; true color, crisp glaze texture, soft contact shadow, no hands/props/clutter/warped text.`;

// Gate: UTF-8 text of 1-780 characters; task: under 120 words, with the
// lighting, background, angle, lens and style decisions locked as slots.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 780 || words >= 120) {
  throw new Error(`entry is ${ENTRY.length} chars / ${words} words; gate is 1-780 chars, task under 120 words`);
}
for (const slot of ["[PRODUCT:", "[BACKGROUND:", "[LIGHTING:", "[ANGLE:", "[LENS:", "[STYLE:"]) {
  if (!ENTRY.includes(slot)) throw new Error(`missing slot ${slot}`);
}
if (!ENTRY.includes("\nEXAMPLE: ")) throw new Error("missing filled example");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
