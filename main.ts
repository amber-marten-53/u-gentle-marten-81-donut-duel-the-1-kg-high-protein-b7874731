import { writeFileSync, mkdirSync } from "node:fs";

function main() {
  // Complete donut recipe for 1 kg high-protein flour - under 1000 chars
  const message = `Donut Recipe for 1 kg High-Protein Flour

Ingredients:
- 1000 g high-protein flour (12-14%)
- 50 g instant yeast
- 80 g sugar
- 12 g salt
- 2 eggs (100 g)
- 480 ml milk, 30°C
- 60 g butter, melted

Knead: Mix dry, add wet, knead 12 min to windowpane. Dough 24-26°C.
Proof 1: 60 min at 28°C until doubled.
Shape: 24 × 50 g balls, rest 10 min, punch 8 cm rings.
Proof 2: 45 min at 28°C until puffy 1.5×.
Fry: 175°C oil, 90 s/side to golden. Drain on rack.

Topping 1 — Vanilla Glaze: 200 g powdered sugar, 30 ml milk, 1 tsp vanilla. Dip warm.
Topping 2 — Cinnamon Sugar: 100 g sugar + 2 tsp cinnamon. Toss warm.

Tips:
1. Autolyse flour+milk 20 min before yeast/salt/butter — relaxes gluten, prevents toughness.
2. Fry exactly 175°C: hotter burns, cooler greases. Use probe thermometer.
3. Proof until dent springs back slowly — overproof collapses, underproof dense.`;

  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, message, "utf-8");
  console.log("Entry written (length):", message.length);
}

main();