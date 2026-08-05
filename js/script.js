const slides = document.querySelectorAll(".slides img");
const dots = document.querySelectorAll(".slider-dots span");
const slider = document.querySelector(".hero-slider");

if (slides.length > 0 && dots.length > 0 && slider) {

    let index = 0;
    let interval;

    function showSlide(i) {

        slides.forEach(slide => {
            slide.classList.remove("active");
        });

        dots.forEach(dot => {
            dot.classList.remove("active");
        });

        slides[i].classList.add("active");
        dots[i].classList.add("active");

    }

    function nextSlide() {

        index++;

        if (index >= slides.length) {
            index = 0;
        }

        showSlide(index);

    }

    showSlide(0);

    interval = setInterval(nextSlide, 3000);

    slider.addEventListener("mouseenter", function () {

        clearInterval(interval);

    });

    slider.addEventListener("mouseleave", function () {

        clearInterval(interval);

        interval = setInterval(nextSlide, 3000);

    });

    dots.forEach((dot, i) => {

        dot.addEventListener("click", function () {

            index = i;

            showSlide(index);

        });

    });

}
const menuBtn = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

console.log(menuBtn);
console.log(mobileMenu);

if(menuBtn && mobileMenu){

    menuBtn.addEventListener("click",()=>{

        console.log("Menu Clicked");

        mobileMenu.classList.toggle("show");

    });

}
document.querySelectorAll(".mobile-menu a").forEach(link => {

    link.addEventListener("click", () => {

        mobileMenu.classList.remove("show");

    });

});