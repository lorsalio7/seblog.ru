const tableContents = document.querySelector(".table-of-contents");

if (tableContents) {
  const tableContentsButton = tableContents.querySelector(
    ".table-of-contents__button",
  );
  const tableContentsNavigation = tableContents.querySelector(
    ".table-of-contents__navigation",
  );

  tableContentsButton.addEventListener("click", () => {
    tableContentsButton.classList.toggle("table-of-contents__button--active");
    tableContentsNavigation.classList.toggle(
      "table-of-contents__navigation--active",
    );
  });
}
