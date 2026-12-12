import { writeFileSync } from "node:fs";
import { docs, hospitals, training, serviceNames } from "./content.mjs";
import { evaluate } from "./evaluation.mjs";
writeFileSync(
  "catalog.json",
  JSON.stringify(
    { docs, hospitals, training, serviceNames, tests: evaluate() },
    null,
    2,
  ),
);
