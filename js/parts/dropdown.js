let dropdown = document.querySelector(".dropdown");

if (dropdown) {
  const dropdownButton = dropdown.querySelector(".dropdown__button");
  const dropdownContent = dropdown.querySelector(".dropdown__content");
  dropdownButton.addEventListener("click", openDropdown);

  function openDropdown() {
    dropdownButton.classList.toggle("dropdown__button--active");
    dropdownContent.classList.toggle("dropdown__content--active");

    dropdownButton.setAttribute("aria-expanded", "true");

    if (dropdownButton.classList.contains("dropdown__button--active")) {
      dropdownButton.setAttribute("aria-expanded", "false");
    }
  }
}
