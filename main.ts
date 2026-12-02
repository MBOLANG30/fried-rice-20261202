// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete recipe (908 characters) to /output/entry.txt.
// Deterministic: the same text on every run, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `Charred-Corn Kimchi Fried Rice
3 cups cold day-old jasmine rice. Sauce: 2 tbsp gochujang, 1 tbsp soy, 1 tsp sesame oil, 1 tsp honey. Protein: 150 g diced spam. Veg: 150 g kimchi, chopped; 100 g charred corn kernels. Egg: 2, beaten. Aromatics: 4 garlic cloves; 3 spring onions; 1 tbsp sesame seeds.
Heat the wok on high 2 min until smoking; add 2 tbsp oil. Fry spam 2 min until crisp edges. Add garlic 20 sec. Push aside; scramble eggs 30 sec. Add rice and kimchi; toss 2 min. Pour gochujang sauce around the edge; toss 2 min. Stir in corn and spring onions 30 sec; finish with sesame oil and seeds.
Variations: (1) Swap spam for 150 g bacon lardons. (2) Top with melted cheese and a fried egg, Korean style.
Tips: Cold rice — day-old, chilled, so it fries, never steams. Smoking wok — let the rice sit 20 sec untouched for charred, smoky edges. Squeeze kimchi — drain its brine first or the rice turns soggy.`;

const outPath = process.argv[2] ?? "/output/entry.txt";
// Gate guard: the sealed scorer accepts 1-1000 UTF-8 characters only.
// Fail loudly here rather than shipping an invalid entry.
if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe is ${RECIPE.length} characters, outside the 1-1000 gate`);
}
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, RECIPE, "utf8");
console.log(`wrote ${RECIPE.length} characters to ${outPath}`);
