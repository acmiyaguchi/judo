import { error } from "@sveltejs/kit";
import { wazaGif } from "$lib";

export async function load({ params, fetch }) {
  // from the static directory
  let url = "/datasets/waza.json";
  let waza = await (await fetch(url)).json();
  let item = waza.find((w) => w.name == params.name);
  if (!item) {
    throw error(404, "Technique not found");
  }
  return {
    title: `${item.name} (${item.translated_name.toLowerCase()})`,
    description: item.description || `Animation of ${item.name}.`,
    image: wazaGif(item),
    imageAlt: `Animation of ${item.name}`,
    waza,
    name: params.name,
  };
}
