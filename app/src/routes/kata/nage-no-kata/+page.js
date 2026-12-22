// the five sets of three throws, in the order they are performed
const sets = [
  ["te-waza", ["uki-otoshi", "seoi-nage", "kata-guruma"]],
  ["koshi-waza", ["uki-goshi", "harai-goshi", "tsurikomi-goshi"]],
  ["ashi-waza", ["okuri-ashi-harai", "sasae-tsurikomi-ashi", "uchi-mata"]],
  ["ma-sutemi-waza", ["tomoe-nage", "ura-nage", "sumi-gaeshi"]],
  ["yoko-sutemi-waza", ["yoko-gake", "yoko-guruma", "uki-waza"]],
];

export async function load({ fetch }) {
  let waza = await (await fetch("/datasets/waza.json")).json();
  return {
    sets: sets.map(([name, throws]) => ({
      name,
      waza: throws.map((t) => waza.find((w) => w.name == t)),
    })),
    title: "Nage-no-kata (Forms of Throwing)",
    description:
      "The 15 throws of nage-no-kata listed by group, with demonstration and instructional videos and the official Kodokan textbook.",
  };
}
