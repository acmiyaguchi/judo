// keyword search over the techniques, with common english and grappling terms
// mapped onto the kodokan names

const category = (name) => (w) => w.category == name;
// escapes are named like kesa-gatame:escapes, so they match with their hold
const named =
  (...names) =>
  (w) =>
    names.includes(w.name.split(":")[0]);
const isThrow = (w) =>
  !["osaekomi-waza", "shime-waza", "kansetsu-waza"].includes(w.category);

// [phrases, filter]; a query containing a phrase only keeps what the filter does
const concepts = [
  [["te waza", "hand throw", "hand technique"], category("te-waza")],
  [["koshi waza", "hip throw", "hip technique"], category("koshi-waza")],
  [
    ["ashi waza", "foot throw", "leg throw", "foot technique", "leg technique"],
    category("ashi-waza"),
  ],
  [["ma sutemi waza", "rear sacrifice"], category("ma-sutemi-waza")],
  [["yoko sutemi waza", "side sacrifice"], category("yoko-sutemi-waza")],
  [["sutemi waza", "sutemi", "sacrifice"], (w) => /sutemi/.test(w.category)],
  [
    ["osaekomi waza", "osaekomi", "osae komi", "pin", "hold down"],
    category("osaekomi-waza"),
  ],
  [
    ["shime waza", "shime", "choke", "strangle", "guillotine"],
    category("shime-waza"),
  ],
  [["kansetsu waza", "kansetsu", "joint lock"], category("kansetsu-waza")],
  [
    ["arm lock", "armlock", "elbow lock"],
    (w) => w.category == "kansetsu-waza" && w.name != "ashi-garami",
  ],
  [["armbar", "arm bar"], (w) => /^ude-hishigi/.test(w.name)],
  [["leg lock", "leglock", "knee lock"], named("ashi-garami")],
  [["nage waza", "tachi waza", "throw", "takedown", "standing"], isThrow],
  [
    ["katame waza", "ne waza", "newaza", "ground", "groundwork", "grappling"],
    (w) => !isThrow(w),
  ],
  [
    ["counter", "reversal"],
    (w) => isThrow(w) && /counter|fend|dodge/i.test(w.description),
  ],
  [["escape"], (w) => /escapes/.test(w.name)],
  [
    ["foot sweep", "leg sweep", "ankle sweep"],
    named(
      "de-ashi-harai",
      "okuri-ashi-harai",
      "harai-tsurikomi-ashi",
      "tsubame-gaeshi"
    ),
  ],
  [
    ["inside trip", "inner trip"],
    named("o-uchi-gari", "ko-uchi-gari", "ko-uchi-makikomi"),
  ],
  [
    ["outside trip", "outer trip"],
    named("o-soto-gari", "ko-soto-gari", "ko-soto-gake"),
  ],
  [
    ["trip"],
    named(
      "o-uchi-gari",
      "ko-uchi-gari",
      "ko-uchi-makikomi",
      "o-soto-gari",
      "ko-soto-gari",
      "ko-soto-gake",
      "kibisu-gaeshi"
    ),
  ],
  [["wraparound", "wrap around"], (w) => /makikomi/.test(w.name)],
  [["scissor"], named("kani-basami")],
  [
    ["leg grab"],
    named(
      "morote-gari",
      "kuchiki-taoshi",
      "kibisu-gaeshi",
      "sukui-nage",
      "kata-guruma"
    ),
  ],
  [["double leg"], named("morote-gari")],
  [["single leg"], named("kuchiki-taoshi")],
  [["ankle pick"], named("kibisu-gaeshi")],
  [["fireman carry", "firemans carry"], named("kata-guruma")],
  [["suplex"], named("ura-nage")],
  [["morote seoi nage", "morote seoi"], named("seoi-nage")],
  [["drop seoi nage", "drop seoi"], named("seoi-otoshi")],
  [["rear naked choke", "rnc"], named("hadaka-jime")],
  [["bow and arrow choke", "bow and arrow"], named("okuri-eri-jime")],
  [["triangle"], (w) => /sankaku/.test(w.name)],
  [["kimura", "americana", "keylock", "key lock"], named("ude-garami")],
  [["headlock"], named("kesa-gatame", "kuzure-kesa-gatame", "koshi-guruma")],
  [["side control"], named("yoko-shiho-gatame")],
  [["mount"], named("tate-shiho-gatame")],
  [["north south"], named("kami-shiho-gatame", "kuzure-kami-shiho-gatame")],
]
  .flatMap(([phrases, filter]) =>
    phrases.map((phrase) => [` ${phrase} `, filter])
  )
  // longest first, so "rear naked choke" is found before "choke"
  .sort((a, b) => b[0].length - a[0].length);

const stopWords = new Set(
  "a an the to of for from with and in on by technique".split(" ")
);
const spellings = { barai: "harai", katame: "gatame" };
const synonyms = {
  big: "major",
  large: "major",
  small: "minor",
  little: "minor",
  outside: "outer",
  inside: "inner",
};

const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const singular = (word) =>
  word.length > 3 && /[^s]s$/.test(word) ? word.slice(0, -1) : word;

function editDistance(a, b) {
  let previous = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    let current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] != b[j - 1])
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function wordScore(word, { name, translated, description }) {
  let starts = (x) => x.startsWith(word) || x.startsWith(synonyms[word]);
  if (name.includes(word)) return 20;
  if (name.some(starts)) return 15;
  if (translated.some(starts)) return 12;
  if (word.length > 3 && description.some(starts)) return 4;
  return 0;
}

function score(words, fields) {
  // ignore spacing, so uchimata and osoto gari match
  let query = words.join("");
  let name = fields.name.join("");
  if (name == query) return 100;
  if (name.startsWith(query)) return 80;
  if (query.length > 2 && name.includes(query)) return 70;

  let scores = words.map((word) => wordScore(word, fields));
  if (scores.every(Boolean)) {
    return scores.reduce((a, b) => a + b) / words.length;
  }

  // misspelled names
  let typos = query.length >= 9 ? 2 : query.length >= 5 ? 1 : 0;
  if (typos && editDistance(query, name) <= typos) return 10;
  if (
    typos &&
    words.length == 1 &&
    fields.name.some((x) => x.length > 3 && editDistance(query, x) <= 1)
  ) {
    return 6;
  }
  return 0;
}

function rank(waza, scorer) {
  return waza
    .map((item) => ({ item, score: scorer(item) }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((result) => result.item);
}

// techniques matching the query, best first
export function searchWaza(query, waza) {
  // japanese names are matched as written, since the rest only handles a-z
  let japanese = query.match(/[\u3005\u3400-\u9fff]+/g);
  if (japanese) {
    return waza.filter((w) =>
      japanese.every((text) => w.japanese_name?.includes(text))
    );
  }

  let words = normalize(query)
    .split(" ")
    .filter(Boolean)
    .map((word) => spellings[word] ?? word);
  if (!words.length) return waza;

  let fields = new Map(
    waza.map((w) => [
      w,
      {
        name: normalize(w.name).split(" "),
        translated: normalize(w.translated_name).split(" "),
        description: normalize(w.description ?? "").split(" "),
      },
    ])
  );

  let filters = [];
  let isName = waza.some((w) => fields.get(w).name.join("") == words.join(""));
  if (!isName) {
    let text = ` ${words.map(singular).join(" ")} `;
    for (let [phrase, filter] of concepts) {
      if (text.includes(phrase)) {
        filters.push(filter);
        text = text.replace(phrase, " ");
      }
    }
    words = text.split(" ").filter((word) => word && !stopWords.has(word));
  }

  let results = rank(waza, (w) => {
    if (!filters.every((filter) => filter(w))) return 0;
    return words.length ? score(words, fields.get(w)) : filters.length;
  });
  if (results.length) return results;

  // nothing matches everything, so show what matches the most of it
  return rank(
    waza,
    (w) =>
      20 * filters.filter((filter) => filter(w)).length +
      words.reduce((sum, word) => sum + wordScore(word, fields.get(w)), 0)
  );
}

// other techniques sharing the most words in their name, then the same category
export function relatedWaza(item, waza, limit = 12) {
  let words = normalize(item.name).split(" ");
  return rank(
    waza.filter((w) => w != item),
    (w) =>
      2 * normalize(w.name).split(" ").filter((x) => words.includes(x)).length +
      (w.category == item.category)
  ).slice(0, limit);
}
