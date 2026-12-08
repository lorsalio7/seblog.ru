import { escapeHTML } from "./escapeHTML";
import { updateOverlayState } from "./overlay";
import { state } from "./state";
import { vars } from "./vars";

let sjs = SimpleJekyllSearch({
  searchInput: vars.searchInput,
  resultsContainer: document.querySelector(".search-window__results"),
  json: "/search.json", // поменять после теста
  searchResultTemplate: '<li><a href="{url}">{title}</a></li>',
  noResultsText:
    '<li class="search-window__not-found">Ничего не найдено 🙁</li>',
  templateMiddleware: function (prop, value) {
    if (prop === "url") {
      // запретим javascript:/data:
      if (/^(javascript:|data:)/i.test(value)) {
        return "#";
      }
    }
    return escapeHTML(value);
  },
});

// let searchModal = document.querySelector(".search-window");
let searchForm = vars.searchModal.querySelector(".search-window__form");
// let openSearchButton = document.querySelector(".search-button");
let closeModalButton = vars.searchModal.querySelector(
  ".search-window__close-button",
);

// let resultsList = vars.searchModal.querySelector(".search-window__results");
let clearFormButton = vars.searchModal.querySelector(
  ".search-window__clear-button",
);

vars.openSearchButton.addEventListener("click", () => {
  vars.openSearchButton.classList.toggle("search-button--active");
  if (vars.openSearchButton.classList.contains("search-button--active")) {
    openSearchWindow();
  } else {
    closeSearchWindow();
  }
});

searchForm.addEventListener("submit", function (e) {
  e.preventDefault(); // Отключаем отправку формы
  return false;
});

vars.searchInput.addEventListener("input", () => {
  if (vars.searchInput.value.length > 0) {
    clearFormButton.classList.add("search-window__clear-button--active");
  } else {
    clearFormButton.classList.remove("search-window__clear-button--active");
  }
});

clearFormButton.addEventListener("click", () => {
  vars.searchInput.value = "";
  vars.resultsList.innerHTML = "";
  clearFormButton.classList.remove("search-window__clear-button--active");
});

function openSearchWindow() {
  state.isOpenSearchMenu = true;
  updateOverlayState();
  if (state.isOpenSiteMenu) {
    closeSiteMenuFromSearch();
  }

  vars.searchModal.style.display = "block";
  vars.searchInput.focus();

  setTimeout(() => {
    vars.searchModal.classList.add("search-window--active");
  }, 10);

  window.addEventListener("keydown", (e) => {
    if (
      e.keyCode === 27 &&
      vars.searchModal.classList.contains("search-window--active")
    ) {
      closeSearchWindow();
    }
    if (
      e.keyCode === 9 &&
      vars.searchModal.classList.contains("search-window--active")
    ) {
      return;
    }
  });

  vars.searchModal.addEventListener("click", (e) => {
    if (
      (!e.target === vars.searchModal &&
        vars.searchModal.classList.contains("search-window--active")) ||
      e.target === vars.searchModal ||
      e.target === closeModalButton
    ) {
      closeSearchWindow();
    }
  });
}

export function closeSearchWindow() {
  state.isOpenSearchMenu = false;
  updateOverlayState();
  vars.searchInput.value = "";
  vars.searchInput.blur();
  vars.searchModal.classList.remove("search-window--active");
  vars.openSearchButton.classList.remove("search-button--active");

  setTimeout(() => {
    vars.searchModal.removeAttribute("style");
    // scrollController.enabledScroll(".fixed-block");
    vars.resultsList.innerHTML = "";
  }, 300);

  window.removeEventListener("keydown", closeSearchWindow);
  vars.searchModal.removeEventListener("click", closeSearchWindow);
}

function closeSiteMenuFromSearch() {
  console.log("Закрылось меню сайта из поиска");

  state.isOpenSiteMenu = false;
  document
    .querySelector(".burger-button")
    .classList.remove("burger-button--active");
  document
    .querySelector(".site-header__site-navigation")
    .classList.remove("site-header__site-navigation--active");

  setTimeout(() => {
    document
      .querySelector(".site-header__site-navigation")
      .removeAttribute("style");
  }, 300);
}
