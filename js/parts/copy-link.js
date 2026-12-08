const copyButtons = document.querySelectorAll("[data-copy-url]");

async function copyTextToClipboard(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();

  try {
    return document.execCommand("copy");
  } finally {
    document.body.removeChild(textarea);
  }
}

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const urlToCopy = button.dataset.copyUrl || window.location.href;
    const originalTitle = button.getAttribute("title") || "Копировать ссылку";

    try {
      const copied = await copyTextToClipboard(urlToCopy);
      if (!copied) return;

      button.classList.add("is-copied");
      button.setAttribute("title", "Ссылка скопирована");
      button.setAttribute("aria-label", "Ссылка скопирована");

      clearTimeout(button._copyTimer);
      button._copyTimer = setTimeout(() => {
        button.classList.remove("is-copied");
        button.setAttribute("title", originalTitle);
        button.setAttribute("aria-label", originalTitle);
      }, 2000);
    } catch (err) {
      console.error("Не удалось скопировать ссылку:", err);
    }
  });
});
