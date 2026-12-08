import { state } from "./state";

function showOverlay() {
  const overlay = document.querySelector(".overlay");
  overlay.style.display = "block";
  requestAnimationFrame(() => overlay.classList.add("overlay--active"));
}

function hideOverlay() {
  const overlay = document.querySelector(".overlay");
  overlay.classList.remove("overlay--active");
  setTimeout(() => overlay.removeAttribute("style"), 300);
}

export function updateOverlayState() {
  if (state.isOpenSiteMenu || state.isOpenSearchMenu) {
    showOverlay();
  } else {
    hideOverlay();
  }
}
