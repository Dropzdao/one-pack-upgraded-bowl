// One Pack, One Seriously Upgraded Bowl
// Writes one complete upgraded instant-noodle recipe to /output/entry.txt.
// Deterministic: the same bytes on every run. No network, no inputs.
const fs = require("node:fs");
const path = require("node:path");

const RECIPE = `SMOKY MISO-BUTTER RAMEN — one pack.

BROTH: 1 tsp miso, 1 tsp butter, 1 tsp soy sauce, 1/2 tsp sesame oil, 1/2 tsp chilli flakes, 1 tsp sesame seeds, 1 garlic clove.
PROTEIN: 60 g sliced chicken thigh (or 5 prawns). VEG: 1 spring onion, handful of spinach, 4 mushrooms, sliced. EGG: 1 egg. TOPPINGS: chilli oil, sesame, spring onion.

COOK: 1) Boil 400 ml water on high heat; add noodles, stir 2 min. 2) Medium heat: add chicken and mushrooms, cook 2 min. 3) Stir in seasoning, miso, soy and garlic; simmer 1 min. 4) Add spinach 30 seconds, slide in egg, cover, low heat 3 min for a jammy yolk. 5) Off heat, stir in butter and sesame oil. Rest 1 min, serve.

VARIATIONS: 1) Spicy peanut: butter becomes 1 tbsp peanut butter plus lime. 2) Veggie: chicken becomes tofu plus sweetcorn.

TIPS: 1) Only 400 ml water, so the broth stays rich. 2) Cook noodles 1 min less than the pack says — they finish in the broth, never soggy. 3) Season last, taste, then add acid or heat — never more salt first.
`;

const outDir = "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), RECIPE, "utf8");
console.log(`Wrote ${[...RECIPE].length} characters to /output/entry.txt`);
