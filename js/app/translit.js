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

let translitForm = document.querySelector(".translit-form");

if (translitForm) {
  let originalInput = translitForm.querySelector("#input-text-original");
  let genButton = translitForm.querySelector("#generate-translit-button");
  let result = translitForm.querySelector(".translit-form__result");

  genButton.addEventListener("click", () => {
    transliterate(originalInput.value);
  });

  function transliterate(str) {
    if (typeof str !== "string") {
      return "";
    }

    str = str.toLowerCase();

    str = str
      .replace(/[\?ъь,()—«»„“‹›‟”‚']+/g, "")
      .replace(/ё/g, "yo")
      .replace(/э/g, "e")
      .replace(/ю/g, "yu")
      .replace(/я/g, "ya")
      .replace(/ч/g, "ch")
      .replace(/ш/g, "sh")
      .replace(/щ/g, "sch")
      .replace(/ц/g, "ts")
      .replace(/ж/g, "zh")
      .replace(/а/g, "a")
      .replace(/б/g, "b")
      .replace(/в/g, "v")
      .replace(/г/g, "g")
      .replace(/д/g, "d")
      .replace(/е/g, "e")
      .replace(/з/g, "z")
      .replace(/и/g, "i")
      .replace(/й/g, "y")
      .replace(/к/g, "k")
      .replace(/л/g, "l")
      .replace(/м/g, "m")
      .replace(/н/g, "n")
      .replace(/о/g, "o")
      .replace(/п/g, "p")
      .replace(/р/g, "r")
      .replace(/с/g, "s")
      .replace(/т/g, "t")
      .replace(/у/g, "u")
      .replace(/ф/g, "f")
      .replace(/х/g, "h")
      .replace(/ы/g, "y")
      .replace(/\s+/g, "-")
      .replace(/–/g, "");

    str = str.replace(/-+/g, "-");

    if (str.length > 0) {
      result.style.display = "block";
      return (result.textContent = str);
    }
  }
}
