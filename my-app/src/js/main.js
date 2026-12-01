const burgerBtn = document.getElementById("burger");
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close");
burgerBtn.addEventListener("click", (event) => {
  event.preventDefault();
  menu.classList.add("open");
});

closeBtn.addEventListener("click", (event) => {
  event.preventDefault();
  menu.classList.toggle("open");
});
