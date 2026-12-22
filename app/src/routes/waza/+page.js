export async function load({ fetch }) {
  // from the static directory
  let url = "/datasets/waza.json";
  return {
    title: "Judo Techniques (Waza) with GIFs",
    description:
      "Search animated GIFs of 100 Kodokan judo throws, holds, chokes, and joint locks, ordered by gokyo-no-waza or Kodokan-IJF classification.",
    waza: (await fetch(url)).json(),
  };
}
