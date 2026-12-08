import { updateOverlayState } from "./overlay";
import { state } from "./state";
import { vars } from "./vars";
import { closeSearchWindow } from "./search-modal";

const burgerButton = document.querySelector(".burger-button");

if (burgerButton) {
  const siteNavigation = document.querySelector(
    ".site-header__site-navigation",
  );
  const siteMenuWidth = window.matchMedia("(max-width: 768px)");

  burgerButton.addEventListener("click", () => {
    burgerButton.classList.toggle("burger-button--active");

    if (burgerButton.classList.contains("burger-button--active")) {
      openSiteMenu();
    } else {
      closeSiteMenu();
    }
  });

  function openSiteMenu() {
    state.isOpenSiteMenu = true;
    updateOverlayState();
    if (state.isOpenSearchMenu) {
      closeSearchFromSiteMenu();
    }
    siteNavigation.style.display = "block";

    setTimeout(() => {
      siteNavigation.classList.add("site-header__site-navigation--active");
    }, 10);
  }

  function closeSiteMenu() {
    state.isOpenSiteMenu = false;
    updateOverlayState();
    siteNavigation.classList.remove("site-header__site-navigation--active");

    setTimeout(() => {
      siteNavigation.removeAttribute("style");
    }, 300);
  }

  function changeMenuView(width) {
    if (!width) {
      burgerButton.classList.remove("burger-button--active");
      siteNavigation.removeAttribute("style");
      closeSiteMenu(); // вызовет updateOverlayState()
    }
  }

  siteMenuWidth.onchange = (e) => {
    changeMenuView(e.matches);
  };

  function closeSearchFromSiteMenu() {
    console.log("Закрылся поиск из меню сайта");

    state.isOpenSearchMenu = false;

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
}
