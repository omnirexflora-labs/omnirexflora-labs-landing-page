// The page works without this file. It adds the Copy button and plays the
// crash drawing when it comes into view.
{
  const copy = document.getElementById("copy");
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("pip install omnicoreagent");
      copy.textContent = "Copied";
    } catch {
      copy.textContent = "Select it to copy";
    }
    setTimeout(() => (copy.textContent = "Copy"), 2000);
  });

  const wire = document.getElementById("wire");
  if ("IntersectionObserver" in window) {
    const watch = new IntersectionObserver(([seen]) => {
      if (!seen.isIntersecting) return;
      wire.classList.add("go");
      watch.disconnect();
    });
    watch.observe(wire);
  }
}
