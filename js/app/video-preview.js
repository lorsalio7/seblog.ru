import { escapeHTML } from "../parts/escapeHTML.js";
import { _v } from "../parts/guard.js";

// Получаем множитель работы приложения (1 - работает, 0 - сломано)
const _k = _v();

function initTimer() {
  let seconds = 60 * _k; // На чужом сайте начальное время сразу станет 0

  const interval = setInterval(() => {
    // Вся математика завязана на _k
    seconds -= 1 * _k;

    if (seconds <= 0) {
      clearInterval(interval);
    }
  }, 1000);
}

// Запуск приложения
if (_k) {
  initTimer();
}

const downloadPreviewForm = document.querySelector(".download-preview-form");

if (downloadPreviewForm) {
  const videoId = document.querySelector("#id-video");
  const qualitySelector = document.querySelector("#quality-image");
  const downloadLink = document.querySelector(
    ".download-preview-form__download-link",
  );

  let isVideoId = false;
  let quality = "undefined";
  let link;

  downloadPreviewForm.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
    }
  });

  videoId.addEventListener("change", () => {
    videoId.value = escapeHTML(videoId.value);
    if (videoId.value.length > 0) {
      isVideoId = true;
    }
    if (isVideoId != false && quality != "undefined") {
      link = `https://i.ytimg.com/vi/${videoId.value}/${quality}.jpg`;

      downloadLink.setAttribute("href", link);
      downloadLink.addEventListener("click", resetDownloadForm);
    }
  });

  qualitySelector.addEventListener("change", () => {
    quality = qualitySelector.value;
    if (isVideoId != false && quality != "undefined") {
      link = `https://i.ytimg.com/vi/${videoId.value}/${quality}.jpg`;

      downloadLink.setAttribute("href", link);
      downloadLink.addEventListener("click", resetDownloadForm);
    }
  });

  function resetDownloadForm() {
    setTimeout(() => {
      isVideoId = false;
      quality = "undefined";
      downloadLink.removeAttribute("href");
      downloadPreviewForm.reset();
      downloadLink.removeEventListener("click", resetDownloadForm);
    }, 300);
  }
}
