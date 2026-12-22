<script>
  import TechniqueSets from "$lib/TechniqueSets.svelte";
  export let data;
</script>

# nage-no-kata

See the [official Kodokan textbook][textbook] for full details.

## techniques

Kata forms differ from the standard techniques shown here.

<TechniqueSets sets={data.sets} />

## videos

<iframe loading="lazy" width="640" height="360" src="https://www.youtube-nocookie.com/embed/YOcVfmmMBLY?si=8jWtB6iUo8pygmsd&enablejsapi=1" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe loading="lazy" width="640" height="360" src="https://www.youtube.com/embed/m3XzJFuWwss?enablejsapi=1" title="Kodokan&#39;s Nage-no-Kata" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

[textbook]: https://www.kodokan.org/wp-content/uploads/2024/07/Kata-textbook-Nage-no-Kata-2nd-20150415.pdf

<style>
    iframe {
        display: block;
        margin: 0 auto;
        margin-bottom: 1em;
    }
</style>
