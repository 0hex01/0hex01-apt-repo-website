// Copy buttons for the setup command panels.
(() => {
  const status = document.querySelector(".copy-status");

  function announce(message) {
    if (!status) return;
    status.textContent = message;
    status.classList.add("show");
    clearTimeout(announce.timer);
    announce.timer = setTimeout(() => status.classList.remove("show"), 2400);
  }

  function selectCode(el) {
    const range = document.createRange();
    range.selectNodeContents(el);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  document.querySelectorAll("button.copy[data-copy]").forEach((button) => {
    const label = button.querySelector(".copy-label") || button;
    const original = label.textContent;
    let reset = null;

    button.addEventListener("click", async () => {
      const code = document.getElementById(button.dataset.copy);
      if (!code) return;
      const text = code.textContent;
      clearTimeout(reset);
      try {
        if (!navigator.clipboard || !navigator.clipboard.writeText)
          throw new Error("clipboard unavailable");
        await navigator.clipboard.writeText(text);
        label.textContent = "Copied";
        button.classList.add("copied");
        announce("Copied to clipboard");
      } catch {
        selectCode(code);
        label.textContent = "Select";
        announce("Press Ctrl+C or Command+C to copy");
      }
      reset = setTimeout(() => {
        label.textContent = original;
        button.classList.remove("copied");
      }, 2400);
    });
  });
})();
