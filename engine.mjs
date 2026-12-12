import {
  training,
  docs,
  hospitals,
  districtNames,
  places,
  serviceNames,
} from "./content.mjs";
export const normalize = (s) =>
  s
    .normalize("NFC")
    .toLowerCase()
    .replace(/[\u200c\u200d]/gu, "")
    .replace(/[^\p{L}\p{N}\p{M}]+/gu, " ")
    .trim();
function includesPhrase(text, phrase) {
  if (!phrase) return false;
  if (/[\u0D00-\u0D7F]/.test(phrase)) return text.includes(phrase);
  return (" " + text + " ").includes(" " + phrase + " ");
}
function charGrams(text) {
  const counts = new Map();
  for (const word of text.split(" ")) {
    const token = " " + word + " ";
    for (let size = 3; size <= 5; size++)
      for (let i = 0; i <= token.length - size; i++) {
        const gram = token.slice(i, i + size);
        counts.set(gram, (counts.get(gram) || 0) + 1);
      }
  }
  return counts;
}
// Fit an in-browser TF-IDF nearest-neighbour index over the multilingual examples.
const examples = Object.entries(training).flatMap(([key, s]) =>
  s
    .split("|")
    .map(normalize)
    .map((text) => ({ key, text, grams: charGrams(text) })),
);
const df = new Map();
for (const row of examples)
  for (const g of row.grams.keys()) df.set(g, (df.get(g) || 0) + 1);
function vector(grams) {
  let norm = 0;
  const result = new Map();
  for (const [g, count] of grams) {
    const weight =
      Math.sqrt(count) *
      (1 + Math.log((examples.length + 1) / (1 + (df.get(g) || 0))));
    result.set(g, weight);
    norm += weight * weight;
  }
  for (const [g, n] of result) result.set(g, n / Math.sqrt(norm));
  return result;
}
for (const item of examples) item.vector = vector(item.grams);
function rank(q) {
  const terms = q
    .split(" ")
    .filter(
      (w) =>
        ![
          "hospital",
          "hospitals",
          "clinic",
          "hospitalil",
          "ആശുപത്രി",
          "kerala",
          "ernakulam",
          "kochi",
          "in",
          "near",
          "me",
          "the",
          "and",
          "at",
        ].includes(w),
    );
  const v = vector(charGrams(terms.join(" "))),
    scores = new Map();
  for (const row of examples) {
    let similarity = 0;
    for (const [gram, value] of row.vector)
      similarity += value * (v.get(gram) || 0);
    const exact = includesPhrase(q, row.text);
    const score = exact ? 1 + row.text.length / 80 + similarity : similarity;
    if (score > (scores.get(row.key)?.score || 0))
      scores.set(row.key, { ...row, score, exact });
  }
  return [...scores.values()].sort((a, b) => b.score - a.score);
}
const knownPlaces = Object.entries(places);
export function interpret(query) {
  const q = normalize(query);
  const district =
    districtNames.find(([, aliases]) =>
      aliases.some((a) => q.split(" ").some((w) => w.startsWith(a))),
    )?.[0] || "";
  const area =
    knownPlaces.find(([, aliases]) =>
      aliases
        .split("|")
        .some((a) =>
          q.split(" ").some((w) => w.startsWith(a) && a.length >= 4),
        ),
    )?.[0] || "";
  const facility =
    hospitals.find((h) => h.aliases.split("|").some((a) => q.includes(a)))
      ?.id || "";
  const ranked = rank(q);
  const doc = ranked.find((r) => !serviceNames[r.key]);
  const features = ranked.filter((r) => serviceNames[r.key]);
  const services = features.filter((r) => r.exact).map((r) => r.key);
  if (doc?.key === "records" && doc.exact && services.includes("lab"))
    services.splice(services.indexOf("lab"), 1);
  if (
    !services.length &&
    features[0]?.score > 0.47 &&
    features[0].score > (doc?.score || 0)
  )
    services.push(features[0].key);
  const useGuide = doc && (doc.exact || doc.score > 0.43) && !services.length;
  const topic =
    useGuide && !(doc.key === "directory" && (area || facility || district))
      ? doc.key
      : "";
  const limits =
    /\b(cost|fee|price|availability|today|tonight|now|vacancy|free|hours|timings|time|rate)\b|ഇന്ന്|ഇപ്പോൾ|സമയം|നിരക്ക്|ചെലവ്|സൗജന്യ/.test(
      q,
    );
  const restricted =
    /\b(cancer|oncology|surgery|paediatrics|pediatrics|dermatology|neurology|gynecology|psychiatry|orthopedic|ambulance|gastroenterology)\b/.test(
      q,
    );
  const general =
    /^(ernakulam|എറണാകുളം|hospitals?|ആശുപത്രി|ashupathri|all hospitals)$/.test(q);
  const kind =
    /public health lab|പൊതുജനാരോഗ്യ ലാബ്/.test(q) && !topic ? "lab" : "";
  return {
    area: area === district ? "" : area,
    district,
    kind,
    facility,
    services,
    topic,
    limits,
    unsupported: false,
    unknown:
      restricted ||
      (!!q &&
        !district &&
        !kind &&
        !general &&
        !topic &&
        !facility &&
        !area &&
        !services.length),
    fuzzy: ranked
      .filter((r) => !r.exact && (services.includes(r.key) || r.key === topic))
      .map((r) => r.text),
  };
}
export function matchHospitals(
  { area, facility, services, strict, district, kind },
  catalog = hospitals,
) {
  return catalog
    .filter(
      (h) =>
        (!district || h.district === district) &&
        (!kind || h.kind === kind) &&
        (!area || h.area === area) &&
        (!facility || h.id === facility),
    )
    .map((h) => ({ ...h, hits: services.filter((k) => h.services[k]).length }))
    .filter((h) =>
      strict
        ? h.hits === services.length
        : !services.length || h.hits || facility || area || district,
    )
    .sort(
      (a, b) =>
        b.hits - a.hits ||
        Object.keys(b.services).length - Object.keys(a.services).length,
    );
}
export function baseline(q) {
  const tokens = normalize(q)
    .split(" ")
    .filter((t) => t.length > 2);
  const scores = docs.map((d) => ({
    key: d[0],
    points: normalize(d[1] + " " + d[6])
      .split(" ")
      .filter((t) => tokens.includes(t)).length,
  }));
  scores.sort((a, b) => b.points - a.points);
  return scores[0].points ? scores[0].key : "";
}
