<script>
  import { trackEvent } from "$lib";

  // Responses go to the existing Google Form; entry.* are its field ids.
  const formUrl =
    "https://docs.google.com/forms/d/e/1FAIpQLSdb0JLuUl9L8GL1BCXmS3zh_qDx3a7Y-Q_1bxjB-_j0e6SaDg";

  // idle, sending, sent, failed
  let status = "idle";

  // Without JavaScript the form posts normally and shows Google's confirmation.
  async function handleSubmit(event) {
    status = "sending";
    try {
      // Google sends no CORS headers, so only network failures are detectable
      await fetch(`${formUrl}/formResponse`, {
        method: "POST",
        mode: "no-cors",
        body: new URLSearchParams(new FormData(event.target)),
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
  <form
    action="{formUrl}/formResponse"
    method="POST"
    on:submit|preventDefault={handleSubmit}
  >
    <label for="name">name (optional)</label>
    <input id="name" name="entry.1759529052" autocomplete="name" />
    <label for="email">email (optional, if you'd like a reply)</label>
    <input
      id="email"
      name="entry.1423551416"
      type="email"
      autocomplete="email"
    />
    <label for="feedback">feedback</label>
    <textarea id="feedback" name="entry.1649982709" rows="8" required />
    <button disabled={status == "sending"}>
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
  button {
    padding: 0.5rem 1rem;
    font: inherit;
  }
</style>
