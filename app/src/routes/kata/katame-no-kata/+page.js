import { kataSets } from "$lib";

// the three sets of five techniques, in the order they are performed
const sets = [
  [
    "osaekomi-waza",
    [
      "kesa-gatame",
      "kata-gatame",
      "kami-shiho-gatame",
      "yoko-shiho-gatame",
      "kuzure-kami-shiho-gatame",
    ],
  ],
  [
    "shime-waza",
    [
      "kata-juji-jime",
      "hadaka-jime",
      "okuri-eri-jime",
      "kataha-jime",
      "gyaku-juji-jime",
    ],
  ],
  [
    "kansetsu-waza",
    [
      "ude-garami",
      "ude-hishigi-juji-gatame",
      "ude-hishigi-ude-gatame",
      "ude-hishigi-hiza-gatame",
      "ashi-garami",
    ],
  ],
];

export async function load({ fetch }) {
  return {
    sets: await kataSets(fetch, sets),
    title: "Katame-no-kata (Forms of Grappling)",
    description:
      "The 15 holds, chokes, and joint locks of katame-no-kata listed by group, with demonstration and instructional videos.",
  };
}
