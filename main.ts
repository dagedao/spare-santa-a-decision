// The last Christmas cookie: eaten, but in Santa's service.
// One fewer decision for a man planning a route over every roof on Earth.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "I ate the last cookie to spare Santa one more decision\u2014he already has every roof on Earth to plan.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
