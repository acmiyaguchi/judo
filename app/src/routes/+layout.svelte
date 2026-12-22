<script>
  import { page } from "$app/stores";
  import { browser } from "$app/environment";
  let entries = ["home", "waza", "kata", "feedback"];

  $: title = $page.data.title
    ? `${$page.data.title} | Judo Notes`
    : "Judo Notes";
  $: description = $page.data.description ?? "My study notes for judo.";

  // analytics event
  $: ga_config = {
    app_name: "judo-notes",
    screen_name: $page.url.pathname,
    page_title: $page.url.pathname,
  };
  $: browser && gtag("event", "page_view", ga_config);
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
