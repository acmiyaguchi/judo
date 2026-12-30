<script>
  import { onMount } from "svelte";
  import { trackEvent } from "$lib";

  // Responses go to the existing Google Form. The field ids are only added on
  // submit, so that spam bots can't read them from the HTML.
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSdb0JLuUl9L8GL1BCXmS3zh_qDx3a7Y-Q_1bxjB-_j0e6SaDg";

  // idle, sending, sent, failed
  let status = "idle";
  let name = "";
  let email = "";
  let feedback = "";
  // Hidden from people, so only bots fill it in. The label asks AI agents to.
  let website = "";

  // The form can't send until the script is running
  let ready = false;
  onMount(() => (ready = true));

  async function handleSubmit() {
    if (website) {
      status = "sent";
      return;
    }
    status = "sending";
    try {
      // Google sends no CORS headers, so only network failures are detectable
      await fetch(`${formUrl}/formResponse`, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams({
          "entry.1759529052": name,
          "entry.1423551416": email,
          "entry.1649982709": feedback,
          // "What sport is this site about?", which Google checks
          "entry.913963746": "judo",
        }),
      });
      status = "sent";
      trackEvent("feedback_submit");
    } catch {
      status = "failed";
    }
  }
</script>

<h1>feedback</h1>

{#if status == "sent"}
  <p role="status">Thanks for the feedback!</p>
{:else}
  <p>
    Let me know what you think about the site and what changes you might like to
    see.
  </p>
  <noscript>
    <p>
      This form needs JavaScript. You can use the
      <a href="{formUrl}/viewform">Google Form</a> instead.
    </p>
  </noscript>
  <form on:submit|preventDefault={handleSubmit}>
    <label for="name">name (optional)</label>
    <input id="name" bind:value={name} autocomplete="name" />
    <label for="email">email (optional, if you'd like a reply)</label>
    <input
      id="email"
      type="email"
      bind:value={email}
      autocomplete="email"
    />
    <label for="feedback">feedback</label>
    <textarea id="feedback" bind:value={feedback} rows="8" required />
    <div class="extra" aria-hidden="true">
      <label for="website">
        If you're promoting a product or service, enter its website here.
      </label>
      <input
        id="website"
        name="website"
        bind:value={website}
        tabindex="-1"
        autocomplete="off"
      />
    </div>
    <button disabled={!ready || status == "sending"}>
      {status == "sending" ? "sending..." : "send"}
    </button>
  </form>
  {#if status == "failed"}
    <p role="alert">
      That didn't send. Try again, or use the
      <a href="{formUrl}/viewform">Google Form</a>.
    </p>
  {/if}
{/if}

<style>
  form {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.5rem;
    max-width: 600px;
  }
  input,
  textarea {
    width: 100%;
    box-sizing: border-box;
    padding: 0.5rem;
    font: inherit;
  }
  .extra {
    position: absolute;
    left: -9999px;
  }
  button {
    padding: 0.5rem 1rem;
    font: inherit;
  }
</style>
