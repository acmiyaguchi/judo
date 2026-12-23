<script>
  import Gallery from "$lib/Gallery.svelte";
  import GroupedGallery from "$lib/GroupedGallery.svelte";
  import SearchBar from "$lib/SearchBar.svelte";
  import { searchWaza } from "$lib/search";
  export let data;

  export let queryTerm = "";
  // category is the kodokan-ijf ordering, group is the gokyo-no-waza ordering
  export let grouping = "group";
  export let showMore = false;

  $: results = searchWaza(queryTerm, data.waza);
</script>

<!-- radio dial for choosing the ordering -->
<div class="option-container">
  <div class="option">
    <SearchBar label />
    {#if queryTerm == ""}
      <div>
        ordering:
        <input type="radio" bind:group={grouping} value="group" id="group" />
        <label for="group">gokyo-no-waza</label>
        <input
          type="radio"
          bind:group={grouping}
          value="category"
          id="category"
        />
        <label for="category">Kodokan-IJF</label>
      </div>
    {/if}
    <div>
      <input type="checkbox" bind:checked={showMore} id="showMore" />
      <label for="showMore">show descriptions by default</label>
    </div>
  </div>
</div>

{#if queryTerm == ""}
  <GroupedGallery waza={data.waza} {grouping} {showMore} />
{:else}
  <h2>{results.length || "no"} {results.length == 1 ? "result" : "results"}</h2>
  <Gallery waza={results} {showMore} />
{/if}

<style>
  .option-container {
    display: flex;
    justify-content: center;
  }
  .option {
    border: 1px solid #ccc;
    padding: 0.5rem;
  }
</style>
