<script>
  import TechniqueSets from "$lib/TechniqueSets.svelte";
  export let data;
</script>

# katame-no-kata

See the [official Kodokan textbooks][textbooks] for full details.

## techniques

_These animations show the standard techniques. The kata forms are different, so see the videos below._

<TechniqueSets sets={data.sets} />

## videos

<iframe loading="lazy" width="640" height="360" src="https://www.youtube-nocookie.com/embed/Rs34kU-ngOs?si=Rz1Cd2X_yK9zyMgw" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

<iframe loading="lazy" width="640" height="360" src="https://www.youtube.com/embed/TXmWKs4A1dk" title="Katame no kata - Kodokan instructional video" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

[textbooks]: https://www.kodokan.org/en/techniques/kata/textbook/

<style>
    iframe {
        display: block;
        margin: 0 auto;
        margin-bottom: 1em;
    }
</style>
