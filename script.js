const hero = document.querySelector(".hero");

const heroRightBtn = document.querySelector(".arrow-right");
const heroLeftBtn = document.querySelector(".arrow-left");

heroRightBtn.addEventListener("click", () => {
    hero.style.transform = "translateX(-50%)";
});

heroLeftBtn.addEventListener("click", () => {
    hero.style.transform = "translateX(0)";
});

window.addEventListener("scroll", () => {
    const nav = document.querySelector("nav");

    if (window.scrollY > 50) {
        nav.classList.add("scrolled");
    } else {
        nav.classList.remove("scrolled");
    }
});

const carousel = document.querySelector(".carousel-cards");
const cards = document.querySelectorAll(".carousel-card");

const leftArrow = document.querySelector(".carousel-arrow-left");
const rightArrow = document.querySelector(".carousel-arrow-right");

function getCardWidth() {
    const card = cards[0];

    const style = window.getComputedStyle(card);
    const gap = parseInt(
        window.getComputedStyle(carousel).gap
    ) || 0;

    return card.offsetWidth + gap;
}


rightArrow.addEventListener("click", () => {

    carousel.scrollBy({
        left: getCardWidth(),
        behavior: "smooth"
    });

});


leftArrow.addEventListener("click", () => {

    carousel.scrollBy({
        left: -getCardWidth(),
        behavior: "smooth"
    });

});


function updateArrows(){

    const maxScroll =
    carousel.scrollWidth - carousel.clientWidth;


    leftArrow.style.display =
    carousel.scrollLeft <= 5
    ? "none"
    : "flex";


    rightArrow.style.display =
    carousel.scrollLeft >= maxScroll - 5
    ? "none"
    : "flex";

}

carousel.addEventListener("scroll", updateArrows);

updateArrows();


const dots = document.querySelectorAll(".dot");

const slideWidth = 1460;

const positions = [
    0,
    (carousel.scrollWidth - carousel.clientWidth) / 2,
    carousel.scrollWidth - carousel.clientWidth
];

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        carousel.scrollTo({
            left: positions[index],
            behavior: "smooth"
        });
    });
});

carousel.addEventListener("scroll", () => {
    const scrollPos = carousel.scrollLeft;

    let current = 0;

    if (scrollPos >= positions[2] - 100) {
        current = 2;
    } else if (scrollPos >= positions[1] - 100) {
        current = 1;
    }

    dots.forEach(dot => dot.classList.remove("active"));
    dots[current].classList.add("active");
});


const input = document.getElementById("search");

const placeholders = [
    "green tea",
    "black tea",
    "chai tea",
    "iced tea",
    "herbal tea"
];

let textIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter() {
    const currentText = placeholders[textIndex];

    if (!deleting) {
        input.placeholder = currentText.slice(0, charIndex);

        charIndex++;

        if (charIndex > currentText.length) {
            deleting = true;
            setTimeout(typeWriter, 1500);
            return;
        }
    } else {
        input.placeholder = currentText.slice(0, charIndex);

        charIndex--;

        if (charIndex < 0) {
            deleting = false;
            textIndex = (textIndex + 1) % placeholders.length;
            charIndex = 0;
        }
    }

    setTimeout(typeWriter, deleting ? 50 : 100);
}

typeWriter();


const reveals = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.classList.add("active");
            }
        });
    },
    {
        threshold: 0.3
    }
);

reveals.forEach(item => observer.observe(item));


const baristaTrack = document.querySelector(".barista-track");
const slides = document.querySelectorAll(".barista-slides");

const prevBtn = document.querySelector(".barista-arrow-left");
const nextBtn = document.querySelector(".barista-arrow-right");

let currentSlide = 0;

function updateSlider() {
    baristaTrack.style.transform =
        `translateX(-${currentSlide * 20}%)`;
}

nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % slides.length;
    updateSlider();
});

prevBtn.addEventListener("click", () => {
    currentSlide =
        (currentSlide - 1 + slides.length) % slides.length;
    updateSlider();
});

const blogTrack = document.querySelector('.blog-track');
const leftBtn = document.querySelector('.blog-arrow-left');
const rightBtn = document.querySelector('.blog-arrow-right');

const card = document.querySelector('.blog-card');
const gap = 24;

function getScrollAmount() {
    return card.offsetWidth + gap;
}

rightBtn.addEventListener('click', () => {
    blogTrack.scrollBy({
        left: getScrollAmount() * 3,
        behavior: 'smooth'
    });
});

leftBtn.addEventListener('click', () => {
    blogTrack.scrollBy({
        left: -getScrollAmount() * 3,
        behavior: 'smooth'
    });
});

const nav = document.querySelector("nav");
const hamburger = document.querySelector(".hamburger");
const closeMenu = document.querySelector(".close-menu");

hamburger.addEventListener("click", () => {
    nav.classList.add("active");
});

closeMenu.addEventListener("click", () => {
    nav.classList.remove("active");
});

const slider = document.querySelector(".testimonial-cards");

const testimonialLeftArrow =
    document.querySelector(".testimonial-arrow-left");

const testimonialRightArrow =
    document.querySelector(".testimonial-arrow-right");

function getTestimonialScrollAmount() {
    const card = document.querySelector(".test-card");
    return card.offsetWidth + 20;
}

testimonialRightArrow.addEventListener("click", () => {
    slider.scrollBy({
        left: getTestimonialScrollAmount(),
        behavior: "smooth"
    });
});

testimonialLeftArrow.addEventListener("click", () => {
    slider.scrollBy({
        left: -getTestimonialScrollAmount(),
        behavior: "smooth"
    });
});


document.querySelectorAll(".footer-arrow").forEach(arrow => {
    arrow.addEventListener("click", (e) => {
        e.stopPropagation();

        const menu = arrow.parentElement.nextElementSibling;

        if (menu.style.display === "block") {
            menu.style.display = "none";
        } else {
            menu.style.display = "block";
        }
    });
});