// run203 — u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// "The Midnight Toast Recipe Contest": one short toast recipe built
// on a single slice of bread and at most four ordinary pantry
// ingredients, with fast steps. The program keeps the recipe as a
// literal and writes it to /output/entry.txt. It reads nothing from
// the network or disk.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Midnight Miso-Honey Toast. One thick slice of bread; butter, miso paste, honey, chilli flakes. 1) Toast the slice until deep golden with crisp edges. 2) Whip 1 tbsp soft butter with 1 tsp miso until pale — it tastes like salted caramel. 3) Spread it edge to edge, generously. 4) Drizzle over 1 tsp honey in slow ribbons. 5) Finish with a pinch of chilli flakes. Eat it standing at the counter with the lights low: salty, sweet, gently hot — a midnight snack that tastes like it is keeping a delicious secret.";

// The competition gate: UTF-8 text of 1 to 600 characters, not only
// whitespace. The recipe is checked before it is written, so a bad
// edit fails loudly here instead of at the grader.
function gateFailures(line: string): string[] {
  const failures: string[] = [];
  if (line.length < 1 || line.length > 600) {
    failures.push(`length ${line.length} outside 1-600`);
  }
  if (!line.trim()) failures.push("must not be only whitespace");
  if (line.trim() !== line) failures.push("must not start or end with whitespace");
  if (line.includes("\n") || line.includes("\r")) {
    failures.push("must be a single block of text, no line breaks");
  }
  return failures;
}

const failures = gateFailures(LINE);
if (failures.length > 0) {
  for (const failure of failures) console.error(`gate failed: ${failure}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`entry.txt written (${LINE.length} chars)`);
