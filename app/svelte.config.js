import adapter from "@sveltejs/adapter-static";
import { mdsvex } from "mdsvex";

/** @type {import('@sveltejs/kit').Config} */
const config = {
  kit: {
    adapter: adapter({
      fallback: "404.html",
    }),
    // makes $page.url absolute links correct in the built pages
    prerender: { origin: "https://judo.acmiyaguchi.me" },
  },
  extensions: [".svelte", ".md"],
  preprocess: mdsvex({
    extensions: [".md"],
  }),
};

export default config;
