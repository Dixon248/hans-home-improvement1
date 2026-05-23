/* =========================
   MOBILE MENU
========================= */

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", mainNav.classList.contains("active"));
  });
}

/* =========================
   CLOSE MOBILE MENU
========================= */

const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {

  link.addEventListener("click", () => {

    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");

  });

});

/* =========================
   ACTIVE NAV ON SCROLL
========================= */

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  window.requestAnimationFrame(() => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 160;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }

  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }

  });

  });

});

/* =========================
   BEFORE & AFTER SLIDER
========================= */

const slides = document.querySelectorAll(".ba-slide");
const prevBtn = document.querySelector(".ba-prev");
const nextBtn = document.querySelector(".ba-next");

let currentSlide = 0;

function showSlide(index) {

  if (!slides.length) {
    return;
  }

  slides.forEach(slide => {
    slide.classList.remove("active");
  });

  slides[index].classList.add("active");

}

/* =========================
   NEXT SLIDE
========================= */

if (nextBtn) {
  nextBtn.addEventListener("click", () => {

  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide(currentSlide);

  });
}

/* =========================
   PREVIOUS SLIDE
========================= */

if (prevBtn) {
  prevBtn.addEventListener("click", () => {

  currentSlide--;

  if (currentSlide < 0) {
    currentSlide = slides.length - 1;
  }

  showSlide(currentSlide);

  });
}

/* =========================
   AUTO SLIDE
========================= */

if (slides.length) {
  setInterval(() => {

  currentSlide++;

  if (currentSlide >= slides.length) {
    currentSlide = 0;
  }

  showSlide(currentSlide);

  }, 7000);
}

/* =========================
   TOUCH SWIPE SUPPORT
========================= */

let touchStartX = 0;
let touchEndX = 0;

const slider = document.querySelector(".ba-slider");

if (slider) {
  slider.addEventListener("touchstart", (e) => {

  touchStartX = e.changedTouches[0].screenX;

  });

  slider.addEventListener("touchend", (e) => {

  touchEndX = e.changedTouches[0].screenX;

  handleSwipe();

  });
}

function handleSwipe() {

  if (touchEndX < touchStartX - 50) {

    currentSlide++;

    if (currentSlide >= slides.length) {
      currentSlide = 0;
    }

    showSlide(currentSlide);

  }

  if (touchEndX > touchStartX + 50) {

    currentSlide--;

    if (currentSlide < 0) {
      currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);

  }

}

/* =========================
   SIMPLE REVEAL ANIMATION
========================= */

const revealItems = document.querySelectorAll(
  ".service-card, .review-card, .ba-slide, .about-content, .quote-form"
);

function revealOnScroll() {

  revealItems.forEach(item => {

    const windowHeight = window.innerHeight;
    const revealTop = item.getBoundingClientRect().top;

    if (revealTop < windowHeight - 80) {

      item.style.opacity = "1";
      item.style.transform = "translateY(0px)";

    }

  });

}

revealItems.forEach(item => {

  item.style.opacity = "0";
  item.style.transform = "translateY(30px)";
  item.style.transition = "all 0.7s ease";

});

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/* =========================
   SERVICES SLIDER
========================= */

const servicesGrid = document.querySelector(".services-grid");
const servicePrev = document.querySelector(".service-prev");
const serviceNext = document.querySelector(".service-next");

if (servicesGrid) {

  let currentServiceIndex = 0;
  let serviceTimer;
  let serviceLocked = false;
  const serviceAutoDelay = 6500;

  function getServiceCards() {
    return servicesGrid.querySelectorAll(".service-card");
  }

  function getVisibleServiceCount() {
    return window.innerWidth <= 1100 ? 1 : 2;
  }

  function scrollToService(index, behavior = "smooth") {

    const serviceCards = getServiceCards();
    const serviceCard = serviceCards[index];

    if (!serviceCard) {
      return;
    }

    servicesGrid.scrollTo({
      left: serviceCard.offsetLeft - servicesGrid.offsetLeft,
      behavior
    });

  }

  function restartServiceTimer() {

    clearTimeout(serviceTimer);

    serviceTimer = setTimeout(() => {
      moveServices("next", false);
    }, serviceAutoDelay);

  }

  function moveServices(direction, manual = true) {

    if (serviceLocked) {
      return;
    }

    const serviceCards = getServiceCards();
    const serviceCard = serviceCards[0];

    if (!serviceCard) {
      return;
    }

    serviceLocked = true;

    const cardsVisible = getVisibleServiceCount();
    const maxIndex = Math.max(serviceCards.length - cardsVisible, 0);

    if (direction === "next") {
      currentServiceIndex = currentServiceIndex >= maxIndex ? 0 : currentServiceIndex + 1;
    } else {
      currentServiceIndex = currentServiceIndex <= 0 ? maxIndex : currentServiceIndex - 1;
    }

    scrollToService(currentServiceIndex);

    setTimeout(() => {
      serviceLocked = false;
    }, 520);

    if (manual) {
      restartServiceTimer();
    } else {
      restartServiceTimer();
    }

  }

  if (servicePrev) {
    servicePrev.addEventListener("click", () => {
      moveServices("prev");
    });
  }

  if (serviceNext) {
    serviceNext.addEventListener("click", () => {
      moveServices("next");
    });
  }

  servicesGrid.addEventListener("touchstart", restartServiceTimer, { passive: true });
  servicesGrid.addEventListener("mouseenter", () => clearTimeout(serviceTimer));
  servicesGrid.addEventListener("mouseleave", restartServiceTimer);

  window.addEventListener("resize", () => {

    const serviceCards = getServiceCards();
    const maxIndex = Math.max(serviceCards.length - getVisibleServiceCount(), 0);

    currentServiceIndex = Math.min(currentServiceIndex, maxIndex);
    scrollToService(currentServiceIndex, "auto");

  });

  restartServiceTimer();

}

/* =========================
   REVIEWS SLIDER
========================= */

const reviewsGrid = document.querySelector(".reviews-grid");
const reviewPrev = document.querySelector(".review-prev");
const reviewNext = document.querySelector(".review-next");

if (reviewsGrid) {

  let currentReviewIndex = 0;
  let reviewTimer;
  let reviewLocked = false;
  const reviewAutoDelay = 7000;

  function getReviewCards() {
    return reviewsGrid.querySelectorAll(".review-card");
  }

  function getVisibleReviewCount() {
    return window.innerWidth <= 1100 ? 1 : 3;
  }

  function scrollToReview(index, behavior = "smooth") {

    const reviewCards = getReviewCards();
    const reviewCard = reviewCards[index];

    if (!reviewCard) {
      return;
    }

    reviewsGrid.scrollTo({
      left: reviewCard.offsetLeft - reviewsGrid.offsetLeft,
      behavior
    });

  }

  function restartReviewTimer() {

    clearTimeout(reviewTimer);

    reviewTimer = setTimeout(() => {
      moveReviews("next", false);
    }, reviewAutoDelay);

  }

  function moveReviews(direction, manual = true) {

    if (reviewLocked) {
      return;
    }

    const reviewCards = getReviewCards();
    const reviewCard = reviewCards[0];

    if (!reviewCard) {
      return;
    }

    reviewLocked = true;

    const cardsVisible = getVisibleReviewCount();
    const maxIndex = Math.max(reviewCards.length - cardsVisible, 0);

    if (direction === "next") {
      currentReviewIndex = currentReviewIndex >= maxIndex ? 0 : currentReviewIndex + 1;
    } else {
      currentReviewIndex = currentReviewIndex <= 0 ? maxIndex : currentReviewIndex - 1;
    }

    scrollToReview(currentReviewIndex);

    setTimeout(() => {
      reviewLocked = false;
    }, 520);

    restartReviewTimer();

  }

  if (reviewPrev) {
    reviewPrev.addEventListener("click", () => {
      moveReviews("prev");
    });
  }

  if (reviewNext) {
    reviewNext.addEventListener("click", () => {
      moveReviews("next");
    });
  }

  reviewsGrid.addEventListener("touchstart", restartReviewTimer, { passive: true });
  reviewsGrid.addEventListener("mouseenter", () => clearTimeout(reviewTimer));
  reviewsGrid.addEventListener("mouseleave", restartReviewTimer);

  window.addEventListener("resize", () => {

    const reviewCards = getReviewCards();
    const maxIndex = Math.max(reviewCards.length - getVisibleReviewCount(), 0);

    currentReviewIndex = Math.min(currentReviewIndex, maxIndex);
    scrollToReview(currentReviewIndex, "auto");

  });

  restartReviewTimer();

}

/* =========================
   FORM SUBMIT
========================= */

const quoteForm = document.querySelector(".quote-form");
const projectPhoto = document.querySelector(".file-upload input");
const fileName = document.querySelector(".file-name");

if (projectPhoto && fileName) {

  projectPhoto.addEventListener("change", () => {

    fileName.textContent = projectPhoto.files.length
      ? projectPhoto.files[0].name
      : "No photo selected";

  });

}

if (quoteForm) {

  quoteForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const submitButton = quoteForm.querySelector("button");
    const originalButtonText = submitButton.textContent;
    const formData = new FormData(quoteForm);

    submitButton.textContent = "Sending Request...";
    submitButton.disabled = true;

    try {

      const response = await fetch(quoteForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      const result = await response.json();

      if (result.success) {

        alert("Thank you! Your quote request has been sent.");

        quoteForm.reset();

        if (fileName) {
          fileName.textContent = "No photo selected";
        }

      } else {

        alert(result.message || "Sorry, something went wrong. Please try again.");

      }

    } catch (error) {

      alert("Sorry, your request could not be sent. Please try again.");

    }

    submitButton.textContent = originalButtonText;
    submitButton.disabled = false;

  });

}

/* =========================
   CAREERS FORM
========================= */

const careersLink = document.querySelector(".careers-link");
const careersModal = document.querySelector(".careers-modal");
const careersClose = document.querySelector(".careers-close");
const careersForm = document.querySelector(".careers-form");

if (careersLink && careersModal) {

  careersLink.addEventListener("click", (e) => {

    e.preventDefault();
    careersModal.classList.add("active");

  });

}

if (careersClose && careersModal) {

  careersClose.addEventListener("click", () => {

    careersModal.classList.remove("active");

  });

}

if (careersModal) {

  careersModal.addEventListener("click", (e) => {

    if (e.target === careersModal) {
      careersModal.classList.remove("active");
    }

  });

}

document.addEventListener("keydown", (e) => {

  if (e.key !== "Escape") {
    return;
  }

  if (mainNav) {
    mainNav.classList.remove("active");
  }

  if (menuToggle) {
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (careersModal) {
    careersModal.classList.remove("active");
  }

});

if (careersForm) {

  careersForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const submitButton = careersForm.querySelector("button");
    const originalButtonText = submitButton.textContent;
    const formData = new FormData(careersForm);

    submitButton.textContent = "Sending Info...";
    submitButton.disabled = true;

    try {

      const response = await fetch(careersForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      const result = await response.json();

      if (result.success) {

        alert("Thank you! Your information has been sent.");
        careersForm.reset();
        careersModal.classList.remove("active");

      } else {

        alert(result.message || "Sorry, something went wrong. Please try again.");

      }

    } catch (error) {

      alert("Sorry, your information could not be sent. Please try again.");

    }

    submitButton.textContent = originalButtonText;
    submitButton.disabled = false;

  });

}

/* =========================
   SMOOTH PAGE LOAD
========================= */

window.addEventListener("load", () => {

  document.body.style.opacity = "1";

});

document.body.style.opacity = "0";
document.body.style.transition = "opacity 0.5s ease";

/* =========================
   EXTRA HERO PARALLAX
========================= */

window.addEventListener("scroll", () => {

  const hero = document.querySelector(".hero");

  if (!hero || window.innerWidth <= 768) {
    return;
  }

  window.requestAnimationFrame(() => {

    let scrollPosition = window.pageYOffset;

    hero.style.backgroundPositionY = `${scrollPosition * 0.18}px`;

  });

});

/* =========================
   SAFETY CHECK
========================= */

if (!slides.length) {

  console.warn("No slides found.");

}


