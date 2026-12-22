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
  // the escapes have names like kesa-gatame:escapes and no description
  let name = item.name.replace(":", " ");
  let translated = item.translated_name.toLowerCase();
  return {
    title: `${name} (${translated})`,
    description:
      item.description ||
      `Animated GIF of ${name} (${translated}), from the Kodokan and IJF Academy judo technique videos.`,
    image: wazaGif(item),
    imageAlt: `Animation of ${item.name}`,
    waza,
    name: params.name,
  };
}
