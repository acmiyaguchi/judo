<script>
  import { page } from "$app/stores";
  import { breadcrumbs, siteUrl } from "$lib";
  import SearchBar from "$lib/SearchBar.svelte";
  let entries = ["home", "waza", "kata", "feedback"];

  $: title = $page.data.title
    ? `${$page.data.title} | Judo Notes`
    : "Judo Notes: Animated Guide to Judo Techniques";
  $: description =
    $page.data.description ??
    "Animated GIFs of the 100 Kodokan judo techniques with English names and descriptions, plus kata videos and study resources.";
  $: path = $page.url.pathname.replace(/\.html$/, "");
  $: canonical = `${siteUrl}${path}`;
  // escape "<" so the json can't close the script tag it sits in
  $: breadcrumbJson = JSON.stringify(breadcrumbs(path)).replace(
    /</g,
    "\\u003c"
  );
  // link previews need an absolute url; every gif is 320x180
  $: image = $page.data.image ?? `${siteUrl}/tai-otoshi.gif`;
  $: imageAlt = $page.data.imageAlt ?? "Animation of tai-otoshi";
</script>

<svelte:head>
  <meta
    name="keywords"
    content="judo, kodokan judo, judo techniques, judo kata, judo waza, gokyo no waza"
  />
  <meta name="author" content="Anthony Miyaguchi" />
  <title>{title}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <link rel="canonical" href={canonical} />
  <meta property="og:url" content={canonical} />
  <meta property="og:type" content="website" />
  <meta property="og:image" content={image} />
  <meta property="og:image:type" content="image/gif" />
  <meta property="og:image:width" content="320" />
  <meta property="og:image:height" content="180" />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
  {#if path != "/"}
    {@html `<script type="application/ld+json">${breadcrumbJson}</${"script"}>`}
  {/if}
</svelte:head>

<main>
  <nav>
    <div>
      {#each entries as entry}
        <a href={entry == "home" ? "/" : `/${entry}`}>[{entry}]</a>
      {/each}
      <!-- the waza page has its own, next to the ordering -->
      {#if $page.route.id != "/waza"}
        <SearchBar />
      {/if}
    </div>
  </nav>
  <slot />
</main>

<style>
  main {
    padding-bottom: 3rem;
    margin: 0 auto;
    max-width: 992px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
  }

  nav div {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }
  nav a {
    padding: 0.4rem 0;
  }

  /* keep embedded videos within the screen on phones */
  main :global(iframe) {
    max-width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
  }

  @media (max-width: 992px) {
    main {
      padding: 0 0.5rem 3rem;
    }
  }
</style>
