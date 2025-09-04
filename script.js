document.addEventListener("DOMContentLoaded", function () {
  /* const input = document.querySelector(".input");
  const showSearch = document.querySelector(".showSearch");
  const searchButton = document.querySelector(".searchButton");
  searchButton.addEventListener("click", function () {
    input.classList.toggle("xmark");
    showSearch.classList.toggle("xmark");
    this.classList.toggle("hide");
  });

  const xmark = document.querySelector(".xmark");
  xmark.addEventListener("click", function () {
    this.style.left = "1000px";
  });
 */
  // to show the offcanvas
  const offcanvasToggler = document.querySelector(".show-offcanvas");
  const offcanvasContent = document.querySelector(".offcanvas-toggle");
  offcanvasToggler.onclick = function () {
    offcanvasContent.style.right = "0";
  };
});
