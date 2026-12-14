const burgerBtn = document.getElementById("burger");
const menu = document.getElementById("menu");
const closeBtn = document.getElementById("close");
const overlay = document.querySelector(".overlay");
const callBtn = document.getElementById("call");
const massageBtn = document.getElementById("message");
const closeBtnfeedback = document.getElementById("closeBtnfeedback");
const feedback = document.getElementById("feedback");
const modalcall = document.getElementById("modalcall");
const closeBtncall = document.getElementById("closeBtncall");

callBtn.addEventListener("click", (event) => {
  event.preventDefault();
  modalcall.classList.add("open");
  overlay.classList.add("active");
  menu.classList.remove("open");
  feedback.classList.remove("open");
});
closeBtncall.addEventListener("click", (event) => {
  event.preventDefault();
  modalcall.classList.toggle("open");
  overlay.classList.remove("active");
});
overlay.addEventListener("click", () => {
  modalcall.classList.remove("open");
  overlay.classList.remove("active");
});

massageBtn.addEventListener("click", (event) => {
  event.preventDefault();
  feedback.classList.add("open");
  overlay.classList.add("active");
  menu.classList.remove("open");
  modalcall.classList.remove("open");
});
closeBtnfeedback.addEventListener("click", (event) => {
  event.preventDefault();
  feedback.classList.toggle("open");
  overlay.classList.remove("active");
});
overlay.addEventListener("click", () => {
  feedback.classList.remove("open");
  overlay.classList.remove("active");
});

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

import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
const swiper = new Swiper(".swiper", {
  modules: [Navigation, Pagination],
  slidesPerView: "auto",
  observer: true,
  observeParents: true,
  spaceBetween: 16,
  breakpoints: {
    1119: {
      enabled: false,
    },
  },

  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    type: "bullets",
  },
});
