const burgerBtn = document.querySelector('.header-burger-menu');
const burgerMenu = document.querySelector('#burgerMenu');
const closeBtn = document.querySelector('.close-burger');
const burgerLinks = document.querySelectorAll("#burgerMenu a");

burgerBtn.addEventListener('click', () => {
    burgerMenu.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    burgerMenu.classList.remove('active');
});

burgerLinks.forEach(link => {
    link.addEventListener("click", () => {
        burgerMenu.classList.remove("active");
    });
});