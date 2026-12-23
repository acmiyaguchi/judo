import { browser, dev } from "$app/environment";
import { writable } from "svelte/store";

const siteUrl = "https://judo.acmiyaguchi.me";

// what the search in the nav is showing on the waza page
const query = writable("");

// breadcrumb trail for search results, e.g. Judo Notes > Waza > Seoi-nage
function breadcrumbs(pathname) {
  let parts = pathname.split("/").filter(Boolean);
  let items = parts.map((part, i) => ({
    name: (part[0].toUpperCase() + part.slice(1)).replace(":", " "),
    item: `${siteUrl}/${parts.slice(0, i + 1).join("/")}`,
  }));
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Judo Notes", item: `${siteUrl}/` }, ...items].map(
      (item, i) => ({ "@type": "ListItem", position: i + 1, ...item })
    ),
  };
}

// get the url to the static host to load images
function staticHostData(path, client = false) {
  let base_url = import.meta.env.VITE_STATIC_HOST;
  if ((browser && dev) || client) {
    base_url = base_url.replace("nginx", "localhost");
  }
  return `${base_url}/${path}`;
}

function wazaGif(waza) {
  return staticHostData(`data/clips/waza-gif/${waza.filename}`, true);
}

// look up the techniques in each set of a kata, given [[set name, [names]], ...]
async function kataSets(fetch, sets) {
  let waza = await (await fetch("/datasets/waza.json")).json();
  return sets.map(([name, techniques]) => ({
    name,
    waza: techniques.map((t) => waza.find((w) => w.name == t)),
  }));
}

// send a custom event to google analytics; page views are tracked automatically
function trackEvent(name, params = {}) {
  if (browser) {
    window.gtag?.("event", name, params);
  }
}

export {
  breadcrumbs,
  kataSets,
  query,
  siteUrl,
  staticHostData,
  trackEvent,
  wazaGif,
};
