import { interpret, baseline } from "./engine.mjs";
const tests = [
  [
    "appointment",
    "How can I get an outpatient appointment online?",
    "ഒപി ബുക്കിംഗ് എങ്ങനെ ചെയ്യാം?",
    "OP ticket engane edukkum?",
  ],
  [
    "register",
    "Can I register a new UHID?",
    "പുതിയ യുഎച്ച്ഐഡി എവിടെ ലഭിക്കും?",
    "puthiya health id engane kittum",
  ],
  [
    "password",
    "Where can I reset a forgotten password?",
    "എന്റെ പാസ്‌വേഡ് മറന്നുപോയി",
    "ente password marannu poyi",
  ],
  [
    "disha",
    "Is there an eHealth helpline?",
    "ദിശയുടെ ഫോൺ നമ്പർ പറയാമോ",
    "disha vilikkan ethra aanu",
  ],
  [
    "kasp",
    "What does the insurance counter do?",
    "കാരുണ്യ പദ്ധതിയുടെ കൗണ്ടർ എവിടെയാണ്?",
    "kasp counter evide aanu",
  ],
  [
    "records",
    "Where are my lab reports stored?",
    "ലാബ് റിപ്പോർട്ട് എവിടെ കാണാം",
    "ente lab result engane nokkam",
  ],
  [
    "directory",
    "Where is the district hospital directory?",
    "ആശുപത്രികളുടെ പട്ടിക കിട്ടുമോ",
    "ernakulam ashupathri pattika venam",
  ],
  [
    "token",
    "How can I choose a booking date?",
    "തീയതി എങ്ങനെ തിരഞ്ഞെടുക്കാം?",
    "department select engane cheyyum",
  ],
  [
    "card",
    "How do I print UHID details?",
    "കാർഡ് ഡൗൺലോഡ് എങ്ങനെ ചെയ്യും?",
    "uhid download cheyyan entha vazhi",
  ],
  [
    "mobile",
    "Where can I link my mobile number?",
    "മൊബൈൽ നമ്പർ എങ്ങനെ ചേർക്കാം?",
    "phone number maattan pattumo",
  ],
  [
    "assistant",
    "Does the assistant speak Malayalam?",
    "മലയാളത്തിൽ ചാറ്റ് ചെയ്യാമോ?",
    "malayalathil chat cheyyamo",
  ],
];
export function evaluate() {
  return tests.flatMap(([expected, ...queries]) =>
    queries.map((query, i) => ({
      query,
      language: ["English", "മലയാളം", "Manglish"][i],
      expected,
      baseline: baseline(query),
      result: interpret(query).topic,
    })),
  );
}
