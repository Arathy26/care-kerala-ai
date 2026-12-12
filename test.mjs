import assert from "node:assert/strict";
import { interpret, matchHospitals } from "./engine.mjs";
import { docs, hospitals, serviceNames } from "./content.mjs";
import { evaluate } from "./evaluation.mjs";
assert.equal(interpret("ആലുവയിൽ കണ്ണാശുപത്രി").area, "Aluva");
assert.equal(interpret("Angamalyil physio undo?").area, "Angamaly");
assert.deepEqual(interpret("Kochi physiotherpy").services, ["physio"]);
assert.deepEqual(interpret("kochi dental hospitals").services, ["dental"]);
assert.equal(interpret("password marannu").topic, "password");
assert.equal(interpret("Thrissur physiotherapy").district, "Thrissur");
assert.equal(interpret("how much is my blood sugar").unknown, true);
assert.equal(interpret("Kochi hospital list").topic, "");
const query = interpret(
  "physiotherapy ulla wheelchair access ulla hospital undo",
);
assert.deepEqual(new Set(query.services), new Set(["physio", "wheel"]));
assert.equal(matchHospitals({ ...query, strict: true }).length, 0);
assert.ok(matchHospitals(query).length > 0);
assert.equal(
  matchHospitals({ ...interpret("angamaly eye hospital"), strict: true })[0].id,
  "lf",
);
for (const h of hospitals)
  for (const [key, url] of Object.entries(h.services)) {
    assert.ok(serviceNames[key]);
    assert.equal(new URL(url).protocol, "https:");
  }
for (const d of docs)
  assert.ok(
    d[1] && d[2] && d[3] && d[4] && new URL(d[5]).protocol === "https:",
  );
const rows = evaluate();
for (const language of new Set(rows.map((r) => r.language))) {
  const subset = rows.filter((r) => r.language === language);
  console.log(
    language,
    "baseline",
    subset.filter((r) => r.baseline === r.expected).length,
    "multilingual",
    subset.filter((r) => r.result === r.expected).length,
    "of",
    subset.length,
  );
}
console.log(
  hospitals.reduce((n, h) => n + Object.keys(h.services).length, 0),
  "sourced service entries",
);
