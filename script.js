// ===============================
// UTILITIES
// ===============================
function createDots(container, count) {
  if (!container) return;
  container.innerHTML = "";
  for (let i = 0; i < count; i++) {
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (i === 0 ? " active" : "");
    dot.type = "button";
    dot.dataset.index = String(i);
    container.appendChild(dot);
  }
}

// ===============================
// HERO IMAGE CAROUSEL
// ===============================
function initHeroCarousel() {
  const carousel = document.querySelector("[data-carousel='hero']");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".hero-slide"));
  const dotsContainer = document.querySelector("[data-dots='hero']");
  const slideCount = slides.length;

  if (!slideCount) return;

  createDots(dotsContainer, slideCount);
  const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

  let index = 0;
  let timerId;

  function showSlide(nextIndex) {
    slides[index].classList.remove("active");
    if (dots[index]) dots[index].classList.remove("active");

    index = (nextIndex + slideCount) % slideCount;

    slides[index].classList.add("active");
    if (dots[index]) dots[index].classList.add("active");
  }

  function nextSlide() {
    showSlide(index + 1);
  }

  function startAuto() {
    stopAuto();
    timerId = setInterval(nextSlide, 4000);
  }

  function stopAuto() {
    if (timerId) clearInterval(timerId);
  }

  if (dotsContainer) {
    dotsContainer.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const dotIndex = target.dataset.index;
      if (dotIndex == null) return;
      const i = parseInt(dotIndex, 10);
      if (!Number.isNaN(i)) {
        showSlide(i);
        startAuto();
      }
    });
  }

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  startAuto();
}

// ===============================
// GENERIC HORIZONTAL SLIDER
// ===============================
function initHorizontalSlider({ sliderAttr, prevAttr, nextAttr, dotsAttr, autoInterval = 5000 }) {
  const track = document.querySelector(`[data-slider='${sliderAttr}']`);
  if (!track) return;

  const items = Array.from(track.children);
  if (!items.length) return;

  // Ensure the track is wide enough to contain all slides side by side
  track.style.width = `${items.length * 100}%`;
  items.forEach((item) => {
    item.style.flex = "0 0 100%";
  });

  let index = 0;
  let timerId;

  const prevButton = prevAttr
    ? document.querySelector(`[data-slider-arrow='${prevAttr}']`)
    : null;
  const nextButton = nextAttr
    ? document.querySelector(`[data-slider-arrow='${nextAttr}']`)
    : null;
  const dotsContainer = dotsAttr
    ? document.querySelector(`[data-dots='${dotsAttr}']`)
    : null;

  if (dotsContainer) {
    createDots(dotsContainer, items.length);
  }

  const dots = dotsContainer ? Array.from(dotsContainer.children) : [];

  function updatePosition() {
    const offset = -index * 100;
    track.style.transform = `translateX(${offset}%)`;
    track.style.transition = "transform 450ms ease";

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function goTo(i) {
    index = (i + items.length) % items.length;
    updatePosition();
  }

  function next() {
    goTo(index + 1);
  }

  function prev() {
    goTo(index - 1);
  }

  function startAuto() {
    stopAuto();
    if (autoInterval > 0) {
      timerId = setInterval(next, autoInterval);
    }
  }

  function stopAuto() {
    if (timerId) clearInterval(timerId);
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      prev();
      startAuto();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      next();
      startAuto();
    });
  }

  if (dotsContainer) {
    dotsContainer.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof HTMLElement)) return;
      const idx = target.dataset.index;
      if (idx == null) return;
      const parsed = parseInt(idx, 10);
      if (!Number.isNaN(parsed)) {
        goTo(parsed);
        startAuto();
      }
    });
  }

  track.addEventListener("mouseenter", stopAuto);
  track.addEventListener("mouseleave", startAuto);

  startAuto();
}

// ===============================
// VOICES VERTICAL SLIDER
// ===============================
function initVoicesSlider() {
  const slider = document.querySelector("[data-slider='voices']");
  if (!slider) return;

  const cards = Array.from(slider.querySelectorAll(".voice-card"));
  if (!cards.length) return;

  let index = 0;
  let timerId;

  const prevButton = document.querySelector("[data-slider-arrow='voices-prev']");
  const nextButton = document.querySelector("[data-slider-arrow='voices-next']");

  function setActive(newIndex) {
    cards[index].classList.remove("active");
    index = (newIndex + cards.length) % cards.length;
    cards[index].classList.add("active");
  }

  function next() {
    setActive(index + 1);
  }

  function prev() {
    setActive(index - 1);
  }

  function startAuto() {
    stopAuto();
    timerId = setInterval(next, 5000);
  }

  function stopAuto() {
    if (timerId) clearInterval(timerId);
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      prev();
      startAuto();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      next();
      startAuto();
    });
  }

  slider.addEventListener("mouseenter", stopAuto);
  slider.addEventListener("mouseleave", startAuto);

  // initial state
  cards[0].classList.add("active");
  startAuto();
}

// ===============================
// LIFE BEYOND CLASSROOMS CAROUSEL
// ===============================
function initLifeCarousel() {
  const carousel = document.querySelector("[data-carousel='life']");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".life-slide"));
  if (!slides.length) return;

  const prevButton = document.querySelector("[data-slider-arrow='life-prev']");
  const nextButton = document.querySelector("[data-slider-arrow='life-next']");

  let index = 0;
  let timerId;

  function show(nextIndex) {
    slides[index].classList.remove("active");
    index = (nextIndex + slides.length) % slides.length;
    slides[index].classList.add("active");
  }

  function next() {
    show(index + 1);
  }

  function prev() {
    show(index - 1);
  }

  function startAuto() {
    stopAuto();
    timerId = setInterval(next, 5000);
  }

  function stopAuto() {
    if (timerId) clearInterval(timerId);
  }

  if (prevButton) {
    prevButton.addEventListener("click", () => {
      prev();
      startAuto();
    });
  }

  if (nextButton) {
    nextButton.addEventListener("click", () => {
      next();
      startAuto();
    });
  }

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  slides[0].classList.add("active");
  startAuto();
}

// ===============================
// MOBILE MENU TOGGLE
// ===============================
function initMobileMenu() {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const mobileNav = document.querySelector(".mobile-nav");
  const body = document.body;

  if (!toggle || !mobileNav) return;

  toggle.addEventListener("click", () => {
    const isExpanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", !isExpanded);
    mobileNav.classList.toggle("active");
    body.style.overflow = !isExpanded ? "hidden" : "";
  });

  // Close menu when clicking on a link or outside
  mobileNav.addEventListener("click", (e) => {
    if (e.target.classList.contains("nav-link") || e.target.closest(".primary-cta")) {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("active");
      body.style.overflow = "";
    }
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (
      mobileNav.classList.contains("active") &&
      !mobileNav.contains(e.target) &&
      !toggle.contains(e.target)
    ) {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("active");
      body.style.overflow = "";
    }
  });

  // Close menu on window resize (if desktop size)
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768 && mobileNav.classList.contains("active")) {
      toggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("active");
      body.style.overflow = "";
    }
  });
}

// ===============================
// TOUCH GESTURES FOR SLIDERS
// ===============================
function addTouchSupport(sliderSelector, onSwipe) {
  const slider = document.querySelector(sliderSelector);
  if (!slider) return;

  let startX = 0;
  let startY = 0;
  let isDragging = false;

  slider.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    isDragging = true;
  });

  slider.addEventListener("touchmove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
  });

  slider.addEventListener("touchend", (e) => {
    if (!isDragging) return;
    isDragging = false;

    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const diffX = startX - endX;
    const diffY = startY - endY;

    // Only trigger swipe if horizontal movement is greater than vertical
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        onSwipe("next");
      } else {
        onSwipe("prev");
      }
    }
  });
}

// ===============================
// INIT
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initHeroCarousel();

  // Industry programs horizontal slider
  const industrySlider = initHorizontalSlider({
    sliderAttr: "industry",
    prevAttr: "industry-prev",
    nextAttr: "industry-next",
    autoInterval: 6000
  });

  // Add touch support for industry slider
  addTouchSupport("[data-slider='industry']", (direction) => {
    const btn = document.querySelector(
      direction === "next"
        ? "[data-slider-arrow='industry-next']"
        : "[data-slider-arrow='industry-prev']"
    );
    if (btn) btn.click();
  });

  // Voices vertical slider
  initVoicesSlider();

  // Add touch support for voices slider
  addTouchSupport("[data-slider='voices']", (direction) => {
    const btn = document.querySelector(
      direction === "next"
        ? "[data-slider-arrow='voices-next']"
        : "[data-slider-arrow='voices-prev']"
    );
    if (btn) btn.click();
  });

  // Life beyond classrooms carousel
  initLifeCarousel();

  // Add touch support for life carousel
  addTouchSupport("[data-carousel='life']", (direction) => {
    const btn = document.querySelector(
      direction === "next"
        ? "[data-slider-arrow='life-next']"
        : "[data-slider-arrow='life-prev']"
    );
    if (btn) btn.click();
  });

  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear().toString();
  }
});

