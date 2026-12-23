<script>
  import Gallery from "$lib/Gallery.svelte";
  import GalleryElement from "$lib/GalleryElement.svelte";
  import { relatedWaza } from "$lib/search";

  export let data;
  // find the name that matches
  let waza = data.waza.find((w) => w.name == data.name);
  let showMore = false;
</script>

<h1>{waza.name}</h1>

<div class="container"><GalleryElement {waza} showMore={true} eager={true} /></div>

<h2>other techniques</h2>

<p>
  <input type="checkbox" bind:checked={showMore} id="showMore" />
  <label for="showMore">show descriptions by default</label>
</p>

<Gallery waza={relatedWaza(waza, data.waza)} {showMore} />

<style>
  h1 {
    text-align: center;
  }
  .container {
    max-width: 600px;
    margin: 0 auto;
  }
</style>
