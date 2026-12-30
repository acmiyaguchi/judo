<script>
  import { inview } from "svelte-inview";
  import { wazaGif } from "$lib";

  export let waza = {};
  let isInView;
  export let showMore = false;
  // put the gif in the page html instead of waiting for it to scroll into view
  export let eager = false;
</script>

<div class="grid-item">
  {#if waza.description}
    <div class="more">
      <button
        on:click={() => (showMore = !showMore)}
        aria-label="description of {waza.name.replace(':', ' ')}"
        aria-expanded={showMore}
        title={showMore ? "click to show less" : "click to show description"}
      >
        {showMore ? "..." : "?"}
      </button>
    </div>
  {/if}
  <div>
    <a data-sveltekit-reload href="/waza/{waza.name}"
      ><b>{waza.name.replace(":", " ")}</b></a
    >
    <br />
    <i>{waza.translated_name.toLowerCase()}</i>
  </div>
  <div
    class="animation"
    use:inview={{
      rootMargin: "50px",
      unobserveOnEnter: true,
    }}
    on:inview_change={({ detail }) => (isInView = detail.inView)}
  >
    {#if eager || isInView}
      {@const alt = [waza.name, waza.description].filter(Boolean).join(" - ")}
      <img src={wazaGif(waza)} {alt} title={alt} />
    {:else}
      <div class="placeholder">
        <i>loading...</i>
      </div>
    {/if}
  </div>

  {#if showMore && waza.description}
    <div class="description">
      {waza.description}
    </div>
    {#if waza.youtube_link}
      <div class="youtube-link">
        <a href={waza.youtube_link} target="_blank" rel="noopener noreferrer">
          [kodokan video]
        </a>
        {#if waza.ijf_link}
          <a href={waza.ijf_link} target="_blank" rel="noopener noreferrer">
            [ijf videos]
          </a>
        {/if}
        {#if waza.wikipedia_link}
          <a
            href={waza.wikipedia_link}
            target="_blank"
            rel="noopener noreferrer"
          >
            [wikipedia]
          </a>
        {/if}
      </div>
    {/if}
  {/if}
</div>

<style>
  /* every gif is 320x180, so reserve the space before it loads */
  .animation {
    aspect-ratio: 16 / 9;
  }
  img {
    display: block;
    width: 100%;
    height: 100%;
  }
  .grid-item {
    text-align: center;
    border: 1px solid #ccc;
  }

  /* make button float at the top right */
  .more {
    float: right;
  }
  .more button {
    min-width: 2rem;
    min-height: 2rem;
  }
  /* .description {
    text-align: justify;
  } */
  /* leave enough room to tap each link */
  .youtube-link a {
    display: inline-block;
    padding: 0.4rem 0.2rem;
  }
</style>
