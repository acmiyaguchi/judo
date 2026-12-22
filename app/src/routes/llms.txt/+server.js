import { groupBy } from "lodash-es";

export const prerender = true;

// a plain text guide to the site for language models, see https://llmstxt.org
export async function GET({ fetch, url }) {
  let waza = await (await fetch("/datasets/waza.json")).json();

  let sections = Object.values(groupBy(waza, "category_id")).map((items) => {
    let lines = items.map((item) => {
      let summary = [item.translated_name, item.description]
        .filter(Boolean)
        .join(". ");
      return `- [${item.name}](${url.origin}/waza/${item.name}): ${summary}`;
    });
    return `## ${items[0].category}\n\n${lines.join("\n")}`;
  });

  let text = `# Judo Notes

> Anthony Miyaguchi's study notes for judo, with a short looping animation, English translation, and description for each technique.

There are ${waza.length} animations covering the 100 Kodokan techniques and 10 escapes, grouped below by the Kodokan-IJF classification. The animations are derived from the "KODOKAN JUDO: 100 Techniques" video series by the Kodokan Judo Institute and the IJF Academy. Technique pages link to the matching Kodokan video where there is one.

## Pages

- [Waza (techniques)](${url.origin}/waza): Searchable gallery of every technique, ordered by gokyo-no-waza or Kodokan-IJF classification.
- [Kata (forms)](${url.origin}/kata): Demonstration and instructional videos for each judo kata.
- [Nage-no-kata](${url.origin}/kata/nage-no-kata): The 15 techniques of the forms of throwing.
- [Katame-no-kata](${url.origin}/kata/katame-no-kata): The 15 techniques of the forms of grappling.

${sections.join("\n\n")}
`;
  return new Response(text, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
