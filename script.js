const navbar = document.querySelector(".navbar")
const menu = document.querySelector(".bx-menu")
const x = document.querySelector(".bx-x")
const navbarbars = document.querySelector(".navbarbars")


navbarbars.addEventListener("click", () => {
    menu.classList.toggle("active");
    x.classList.toggle("active");
    navbar.classList.toggle("active");
});