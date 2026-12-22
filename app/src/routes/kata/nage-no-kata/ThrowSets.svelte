<script>
  import GalleryElement from "$lib/GalleryElement.svelte";

  // [{ name, waza: [...] }], in the order they are performed
  export let sets = [];
</script>

{#each sets as set, i}
  <section>
    <h3>{i + 1}. {set.name}</h3>
    <div class="throws">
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
  .throws {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.5rem;
  }

  /* three across is too small to follow on a phone */
  @media (max-width: 600px) {
    .throws {
      grid-template-columns: 1fr;
    }
  }
</style>
