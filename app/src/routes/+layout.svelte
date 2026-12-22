<script>
  import { page } from "$app/stores";
  let entries = ["home", "waza", "kata", "feedback"];

  $: title = $page.data.title
    ? `${$page.data.title} | Judo Notes`
    : "Judo Notes";
  $: description = $page.data.description ?? "My study notes for judo.";
  // link previews need an absolute url; every gif is 320x180
  $: image = $page.data.image ?? `${$page.url.origin}/tai-otoshi.gif`;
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
  <meta property="og:type" content="website" />
  <meta property="og:image" content={image} />
  <meta property="og:image:type" content="image/gif" />
  <meta property="og:image:width" content="320" />
  <meta property="og:image:height" content="180" />
  <meta property="og:image:alt" content={imageAlt} />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<main>
  <nav>
    <div>
      {#each entries as entry}
        <a href={entry == "home" ? "/" : `/${entry}`}>[{entry}]</a>
        <span />
      {/each}
    </div>
  </nav>
  <slot />
</main>

<style>
  main {
    margin-top: 1rem;
    padding-bottom: 3rem;
    margin: 0 auto;
    max-width: 992px;
    box-sizing: border-box;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
      Oxygen-Sans, Ubuntu, Cantarell, "Helvetica Neue", sans-serif;
  }

  /* keep embedded videos within the screen on phones */
  main :global(iframe) {
    max-width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
  }

  @media (max-width: 992px) {
    main {
      padding: 0 0.5rem;
    }
  }
</style>
