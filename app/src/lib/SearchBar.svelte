<script>
  import Fuse from "fuse.js";
  import { onDestroy, onMount } from "svelte";
  import { trackEvent } from "$lib";
  export let data = [];
  export let keys = [];
  export let filteredData = [];
  export let queryTerm = "";
  let threshold = 0.4;

  let searchTimer;
  let lastTracked = "";

  $: fuse = new Fuse(data, { keys: keys, includeScore: true });

  function handleQueryTerm(queryTerm) {
    if (queryTerm === "") {
      filteredData = data;
      return;
    }
    let result = fuse.search(queryTerm);
    filteredData = result
      .filter((item) => item.score < threshold)
      .map((item) => item.item);
  }
  function handleInput(event) {
    queryTerm = event.target.value.trim();
    handleQueryTerm(queryTerm);
    // wait for a pause in typing so each search is only counted once
    clearTimeout(searchTimer);
    searchTimer = setTimeout(trackSearch, 1000);
  }
  // also called when leaving the input, e.g. to click on a result
  function trackSearch() {
    clearTimeout(searchTimer);
    if (queryTerm && queryTerm !== lastTracked) {
      trackEvent("search", { search_term: queryTerm });
    }
    lastTracked = queryTerm;
  }
  onDestroy(() => clearTimeout(searchTimer));

  // simulate trigger of input event
  onMount(() => {
    handleQueryTerm(queryTerm);
  });
</script>

search:
<input
  type="text"
  on:input={handleInput}
  on:change={trackSearch}
  bind:value={queryTerm}
/>
{#if filteredData.length}
  {filteredData.length} items
{/if}
