const navLinks = document.querySelectorAll(".nav-menu .nav-link");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");
const themebutton = document.querySelector("#theme-button");
menuOpenButton.addEventListener("click", () => {
    //toggle mobile menu visibility
    document.body.classList.toggle("show-mobile-menu");
});
// close menu when the close menu is clicked
menuCloseButton.addEventListener("click", () => menuOpenButton.click());
// // close menu when the nav link is clicked
navLinks.forEach(link => {
    link.addEventListener("click", () => menuOpenButton.click());
});
if (localStorage.getItem("dark-mode") === "true") {
    document.body.classList.add("dark-mode");
}
themebutton.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    localStorage.setItem("dark-mode", document.body.classList.contains("dark-mode"));

});

const swiper = new Swiper('.slider-wrapper', {
    loop: true,
    grabCursor: true,
    spaceBetween: 25,

    // If we need pagination
    pagination: {
        el: '.swiper-pagination',
        clickable: true,
        dynamicBullets: true,
    },

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2

        },
        1024: {
            slidesPerView: 3
        }
    }
});