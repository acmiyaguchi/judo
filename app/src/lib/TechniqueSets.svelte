<script>
  import GalleryElement from "./GalleryElement.svelte";

  // [{ name, waza: [...] }], in the order they are performed
  export let sets = [];
</script>

{#each sets as set, i}
  <section>
    <h3>{i + 1}. {set.name}</h3>
    <div class="techniques">
      {#each set.waza as waza}
        <GalleryElement {waza} />
      {/each}
    </div>
  </section>
{/each}

<style>
  section {
    border: 1px solid #ccc;
    padding: 0.5rem;
    margin-bottom: 1rem;
  }
  h3 {
    margin: 0 0 0.5rem;
  }
  .techniques {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: 0.5rem;
  }
</style>
