const gallery = document.getElementById("gallery-grid");
const imagesPerLoad = 18;
let visibleCount = imagesPerLoad;

const galleryItems = Array.from(gallery.children);
function displayGallery() {
    let displayed = 0;
    let totalMatching = 0;

    galleryItems.forEach(function(item) {
        const matches = activeCategory === "all" ||
            item.dataset.category === activeCategory;

        if (!matches) {
            item.style.display = "none";
            return;
        }

        totalMatching++;

        if (displayed < visibleCount) {
            item.style.display = "block";
            displayed++;
        } else {
            item.style.display = "none";
        }
    });

    loadMoreBtn.style.display =
        totalMatching > visibleCount ? "block" : "none";
}
const loadMoreBtn = document.createElement("button");

loadMoreBtn.textContent = "Load More";
loadMoreBtn.id = "load-more";
gallery.after(loadMoreBtn);
loadMoreBtn.addEventListener("click", function() {
    visibleCount += imagesPerLoad;
    displayGallery();
});
const categories = [
    "nature",
    "architecture",
    "people",
    "lifestyle"
];

const categoryImages = {};

categories.forEach(function(category) {
    categoryImages[category] = Array.from(gallery.children).filter(function(item) {
        return item.dataset.category === category;
    });
});

gallery.innerHTML = "";

let index = 0;
let hasImages = true;

while (hasImages) {
    hasImages = false;

    categories.forEach(function(category) {
        if (categoryImages[category][index]) {
            gallery.appendChild(categoryImages[category][index]);
            hasImages = true;
        }
    });

    index++;
}
const all = document.getElementById("all-btn");
const nature = document.getElementById("nature-btn");
const architecture = document.getElementById("architecture-btn");
const people = document.getElementById("people-btn");
const lifestyle = document.getElementById("lifestyle-btn");

function filterGallery(category, activeButton) {
    activeCategory = category;
    visibleCount = imagesPerLoad;

    displayGallery();

    const buttons = [all, nature, architecture, people, lifestyle];

    buttons.forEach(function(button) {
        button.classList.remove("active");
    });

    activeButton.classList.add("active");
}


all.addEventListener("click",function(){
    filterGallery("all", all);
});
nature.addEventListener("click",function(){
    filterGallery("nature", nature);
});
architecture.addEventListener("click",function(){
    filterGallery("architecture", architecture);
});
people.addEventListener("click",function(){
    filterGallery("people", people);
});
lifestyle.addEventListener("click",function(){
    filterGallery("lifestyle", lifestyle);
});


const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const closeBtn = document.getElementById("lightbox-close");
const prevBtn = document.getElementById("lightbox-prev");
const nextBtn = document.getElementById("lightbox-next");

const galleryImages = gallery.getElementsByTagName("img");
let visibleImages = Array.from(galleryImages);

let currentIndex = 0;
function changeLightboxImage() {
    lightboxImage.classList.add("fade-out");

    setTimeout(function() {
        lightboxImage.src = visibleImages[currentIndex].src;
        lightboxCaption.textContent = visibleImages[currentIndex].alt;
         lightboxCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;

        lightboxImage.classList.remove("fade-out");
    }, 300);
}

for (let i = 0; i < galleryImages.length; i++) {
    galleryImages[i].addEventListener("click", function() {

        visibleImages = Array.from(galleryImages).filter(function(img) {
            return img.parentElement.style.display !== "none";
        });

        currentIndex = visibleImages.indexOf(galleryImages[i]);

        lightboxImage.src = visibleImages[currentIndex].src;
        lightboxCaption.textContent = visibleImages[currentIndex].alt;
        lightboxCounter.textContent = `${currentIndex + 1} / ${visibleImages.length}`;
        lightbox.classList.add("active")
    });
}

closeBtn.addEventListener("click", function() {
    lightbox.classList.remove("active");
});

prevBtn.addEventListener("click", function() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    changeLightboxImage();

});

nextBtn.addEventListener("click", function() {

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    changeLightboxImage();

});

document.addEventListener("keydown", function(event) {

    if (lightbox.classList.contains("active")) {

        if (event.key === "Escape") {
            lightbox.classList.remove("active");
        }

        if (event.key === "ArrowRight") {
            nextBtn.click();
        }

        if (event.key === "ArrowLeft") {
            prevBtn.click();
        }

    }

});

lightbox.addEventListener("click", function(event) {
    if (event.target === lightbox) {
        lightbox.classList.remove("active");
    }
});
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

const revealElements = document.querySelectorAll(".reveal");

revealElements.forEach(function(element) {
    observer.observe(element);
});

const navbar = document.querySelector("nav");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

const backToTop = document.getElementById("back-to-top");

window.addEventListener("scroll", function() {
    if (window.scrollY > 400) {
        backToTop.style.display = "flex";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
loadMoreBtn.addEventListener("click", function() {
    visibleCount += imagesPerLoad;
    displayGallery();
});
displayGallery();