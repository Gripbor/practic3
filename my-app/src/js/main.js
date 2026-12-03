const burgerBtn = document.getElementById("burger");
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close");
const overlay = document.querySelector(".overlay");

burgerBtn.addEventListener("click", (event) => {
  event.preventDefault();
  menu.classList.add("open");
  overlay.classList.add("active");
});
closeBtn.addEventListener("click", (event) => {
  event.preventDefault();
  menu.classList.toggle("open");
  overlay.classList.remove("active");
});
overlay.addEventListener("click", () => {
  menu.classList.remove("open");
  overlay.classList.remove("active");
});

const navItems = document.querySelectorAll(".main-nav--section");
navItems[0].classList.add("active");

navItems.forEach((item) => {
  item.addEventListener("click", function (event) {
    event.preventDefault();
    navItems.forEach((navItem) => {
      navItem.classList.remove("active");
    });
    this.classList.add("active");
  });
});

const menuItems = document.querySelectorAll(".menu__list li");
menuItems.forEach((item) => {
  item.addEventListener("click", function (event) {
    event.preventDefault();
    menuItems.forEach((element) => {
      element.classList.remove("active");
    });
    this.classList.add("active");
  });
});

const brand = document.getElementById("brandlist");
const btnMore = document.getElementById("more");

btnMore.addEventListener("click", (event) => {
  event.preventDefault();

  brand.classList.toggle("show-all");

  if (brand.classList.contains("show-all")) {
    btnMore.querySelector("p").textContent = "Скрыть";
  } else {
    btnMore.querySelector("p").textContent = "Показать все";
  }
});
