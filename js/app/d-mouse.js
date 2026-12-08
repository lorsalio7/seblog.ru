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

let mouseD = document.querySelector(".d-mouse");

if (mouseD) {
  let mouseDfield = mouseD.querySelector(".d-mouse__action-field");
  let mouseDtimer = mouseD.querySelector(".d-mouse__seconds");
  let mouseDbutton = mouseD.querySelector(".d-mouse__button");
  let singleClickCount = document.querySelector(
    ".d-mouse-result__counter--single",
  );
  let doubleClickCount = document.querySelector(
    ".d-mouse-result__counter--double",
  );

  let clickTime = 0;

  mouseDfield.addEventListener("click", splashField);

  function splashField(e) {
    let x = e.clientX;
    let y = e.clientY;

    let fieldCoords = mouseDfield.getBoundingClientRect();

    let xInside = x - fieldCoords.left;
    let yInside = y - fieldCoords.top;

    const fieldEffect = document.createElement("span");
    fieldEffect.classList.add("d-mouse__effect");
    fieldEffect.style.top = yInside + "px";
    fieldEffect.style.left = xInside + "px";
    mouseDfield.appendChild(fieldEffect);
    setTimeout(() => fieldEffect.remove(), 300);

    if (clickTime === 0) {
      clickTime = new Date().getTime();
      singleClickCount.textContent = parseInt(singleClickCount.textContent) + 1;
    } else {
      if (new Date().getTime() - clickTime < 500) {
        doubleClickCount.textContent =
          parseInt(doubleClickCount.textContent) + 1;
        clickTime = 0;
      } else {
        clickTime = new Date().getTime();
        singleClickCount.textContent =
          parseInt(singleClickCount.textContent) + 1;
      }
    }
  }

  mouseDbutton.addEventListener("click", startTimer);

  function startTimer() {
    mouseDbutton.classList.add("d-mouse__button--hidden");
    let downTimer = setInterval(function () {
      mouseDtimer.textContent = parseInt(mouseDtimer.textContent) - 1;
      if (parseInt(mouseDtimer.textContent) === 0) {
        clearInterval(downTimer);
        mouseDtimer.textContent = 60;
        mouseDbutton.textContent = "Повторить";
        mouseDbutton.classList.remove("d-mouse__button--hidden");
      }
    }, 1000);
  }
}
