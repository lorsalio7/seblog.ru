let yearContainer = document.querySelector(".site-footer__year");

if (yearContainer) {
  yearContainer.textContent = new Date().getFullYear();
}
