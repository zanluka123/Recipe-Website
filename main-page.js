const mobileNavIcon = document.querySelector(".mobile-navbar-icon");
const mobileNav = document.querySelector(".mobile-navbar");

mobileNavIcon.addEventListener("click", () => {
  mobileNav.classList.toggle("hidden");
});

window.addEventListener("resize", function () {
  if (!window.innerWidth <= 768) {
    mobileNavIcon.classList.add("hidden");
    mobileNav.classList.add("hidden");
  }
});
