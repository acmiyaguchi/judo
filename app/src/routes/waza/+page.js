export async function load({ fetch }) {
  // from the static directory
  let url = "/datasets/waza.json";
  return {
    title: "Waza (techniques)",
    description: "Searchable GIFs of Judo Techniques.",
    waza: (await fetch(url)).json(),
  };
}
