<script>
  import { afterNavigate, beforeNavigate } from "$app/navigation";
  import { page } from "$app/stores";
  import { onDestroy } from "svelte";
  import { query, trackEvent } from "$lib";

  // show "search:" in front of the field instead of a placeholder inside it
  export let label = false;

  let value = "";
  let searchTimer;
  let lastTracked = "";

  $: onWaza = $page.route.id == "/waza";

  function handleInput() {
    if (!onWaza) return;
    $query = value.trim();
    // wait for a pause in typing so each search is only counted once
    clearTimeout(searchTimer);
    searchTimer = setTimeout(trackSearch, 1000);
  }
  function trackSearch() {
    clearTimeout(searchTimer);
    if ($query && $query !== lastTracked) {
      trackEvent("search", { search_term: $query });
    }
    lastTracked = $query;
  }
  // keep the search in the url, so it can be shared and survives going back.
  // only done once typing is over, since analytics counts url changes as views
  function saveSearch() {
    if (!onWaza) return;
    trackSearch();
    let url = new URL(location.href);
    if ($query) {
      url.searchParams.set("q", $query);
    } else {
      url.searchParams.delete("q");
    }
    if (url.href !== location.href) {
      history.replaceState(history.state, "", url);
    }
  }
  // other pages submit the form normally, which opens /waza?q=...
  function handleSubmit(event) {
    if (!onWaza) return;
    event.preventDefault();
    saveSearch();
    // hide the keyboard on phones
    event.target.elements.q.blur();
  }

  beforeNavigate(({ type }) => {
    // the url has already changed when going back or forward
    if (type != "popstate") saveSearch();
  });
  afterNavigate(({ to }) => {
    let q = to?.url.searchParams.get("q") ?? "";
    value = to?.route.id == "/waza" ? q.trim() : "";
    $query = value;
    trackSearch();
  });
  onDestroy(() => clearTimeout(searchTimer));
</script>

<form action="/waza" role="search" on:submit={handleSubmit}>
  {#if label}<label for="search">search:</label>{/if}
  <input
    id="search"
    type="search"
    name="q"
    placeholder={label ? undefined : "search"}
    aria-label={label ? undefined : "search techniques"}
    autocomplete="off"
    autocapitalize="none"
    spellcheck="false"
    bind:value
    on:input={handleInput}
    on:change={saveSearch}
  />
</form>

<style>
  form {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    flex: 1;
    min-width: 0;
    max-width: 16rem;
  }
  input {
    flex: 1;
    min-width: 0;
    box-sizing: border-box;
    /* ios zooms into inputs with text smaller than 16px */
    font-size: 16px;
  }
</style>
