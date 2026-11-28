
/* =========================================
   GRACIOUS OPTICAL SERVICES
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. HAMBURGER MENU
========================================= */

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("open");

        const isOpen = navigation.classList.contains("open");

        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navigation.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navigation.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

const heroMessages = Array.from(document.querySelectorAll(".hero-message"));
const heroDots = Array.from(document.querySelectorAll(".hero-dot"));
const heroReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (heroMessages.length) {
    let activeMessageIndex = heroMessages.findIndex(function (message) {
        return message.classList.contains("is-active");
    });
    let heroTimer = null;

    if (activeMessageIndex < 0) {
        activeMessageIndex = 0;
    }

    function showHeroMessage(index) {
        activeMessageIndex = index % heroMessages.length;

        heroMessages.forEach(function (message, messageIndex) {
            const isActive = messageIndex === activeMessageIndex;
            message.classList.toggle("is-active", isActive);
            message.setAttribute("aria-hidden", String(!isActive));
        });

        heroDots.forEach(function (dot, dotIndex) {
            const isActive = dotIndex === activeMessageIndex;
            dot.classList.toggle("is-active", isActive);
            dot.setAttribute("aria-pressed", String(isActive));
        });
    }

    function startHeroRotation() {
        window.clearInterval(heroTimer);
        if (!heroReduceMotion && heroMessages.length > 1) {
            heroTimer = window.setInterval(function () {
                showHeroMessage(activeMessageIndex + 1);
            }, 6000);
        }
    }

    showHeroMessage(activeMessageIndex);

    heroDots.forEach(function (dot, index) {
        dot.addEventListener("click", function () {
            if (index < heroMessages.length) {
                showHeroMessage(index);
                startHeroRotation();
            }
        });
    });

    startHeroRotation();
}

const aboutSlider = document.querySelector("[data-about-slider]");

if (aboutSlider) {
    const slideTrack = aboutSlider.querySelector(".about-photo-track");
    const slides = slideTrack ? Array.from(slideTrack.querySelectorAll(".about-photo")) : [];

    if (slideTrack && slides.length > 1) {
        let activeSlide = 0;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let autoplayTimer = null;

        function showSlide(index) {
            activeSlide = (index + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle("is-active", slideIndex === activeSlide);
                slide.setAttribute("aria-hidden", String(slideIndex !== activeSlide));
            });
        }

        function stopAutoplay() {
            window.clearInterval(autoplayTimer);
            autoplayTimer = null;
        }

        function startAutoplay() {
            if (reduceMotion || aboutSlider.matches(":hover")) {
                return;
            }

            stopAutoplay();
            autoplayTimer = window.setInterval(function () {
                showSlide(activeSlide + 1);
            }, 5000);
        }

        aboutSlider.addEventListener("mouseenter", stopAutoplay);
        aboutSlider.addEventListener("mouseleave", startAutoplay);

        showSlide(activeSlide);
        startAutoplay();
    }
}

const founderSlider = document.querySelector("[data-founder-slider]");

if (founderSlider) {
    const slideTrack = founderSlider.querySelector(".founder-slide-track");
    const slides = slideTrack ? Array.from(slideTrack.querySelectorAll(".founder-slide")) : [];

    if (slideTrack && slides.length > 1) {
        let activeSlide = 0;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let autoplayTimer = null;

        function showSlide(index) {
            activeSlide = (index + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle("is-active", slideIndex === activeSlide);
                slide.setAttribute("aria-hidden", String(slideIndex !== activeSlide));
            });
        }

        function stopAutoplay() {
            window.clearInterval(autoplayTimer);
            autoplayTimer = null;
        }

        function startAutoplay() {
            if (reduceMotion || founderSlider.matches(":hover")) {
                return;
            }

            stopAutoplay();
            autoplayTimer = window.setInterval(function () {
                showSlide(activeSlide + 1);
            }, 5000);
        }

        founderSlider.addEventListener("mouseenter", stopAutoplay);
        founderSlider.addEventListener("mouseleave", startAutoplay);

        showSlide(activeSlide);
        startAutoplay();
    }
}

const productSlider = document.querySelector("[data-product-slider]");

if (productSlider) {
    const slideTrack = productSlider.querySelector(".product-slide-track");
    const slides = slideTrack ? Array.from(slideTrack.querySelectorAll(".product-slide")) : [];

    if (slideTrack && slides.length > 1) {
        let activeSlide = 0;
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        let autoplayTimer = null;

        function showSlide(index) {
            activeSlide = (index + slides.length) % slides.length;
            slides.forEach(function (slide, slideIndex) {
                slide.classList.toggle("is-active", slideIndex === activeSlide);
                slide.setAttribute("aria-hidden", String(slideIndex !== activeSlide));
            });
        }

        function stopAutoplay() {
            window.clearInterval(autoplayTimer);
            autoplayTimer = null;
        }

        function startAutoplay() {
            if (reduceMotion || productSlider.matches(":hover")) {
                return;
            }

            stopAutoplay();
            autoplayTimer = window.setInterval(function () {
                showSlide(activeSlide + 1);
            }, 5000);
        }

        productSlider.addEventListener("mouseenter", stopAutoplay);
        productSlider.addEventListener("mouseleave", startAutoplay);

        showSlide(activeSlide);
        startAutoplay();
    }
}


/* =========================================
   2. SMOOTH SCROLLING
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
        const targetId = this.getAttribute("href");

        if (targetId === "#") return;

        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =========================================
   3. BACK TO TOP BUTTON
========================================= */

const backToTop = document.querySelector(".back-to-top");

if (backToTop) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 400) {
            backToTop.classList.add("show");
        } else {
            backToTop.classList.remove("show");
        }
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* =========================================
   4. PROMOTIONAL POP-UP FLIER
========================================= */

const promoPopup = document.querySelector(".promo-popup");
const closePopup = document.querySelector(".close-popup");

if (promoPopup) {
    window.addEventListener("load", function () {
        setTimeout(function () {
            promoPopup.classList.add("show");
        }, 3000);
    });
}

if (closePopup && promoPopup) {
    closePopup.addEventListener("click", function () {
        promoPopup.classList.remove("show");
    });
}


/* =========================================
   5. TESTIMONIAL CONTINUOUS SLIDER
========================================= */

const testimonialTrack = document.querySelector(".testimonial-track");

if (testimonialTrack) {
    testimonialTrack.addEventListener("mouseenter", function () {
        testimonialTrack.style.animationPlayState = "paused";
    });

    testimonialTrack.addEventListener("mouseleave", function () {
        testimonialTrack.style.animationPlayState = "running";
    });

    testimonialTrack.addEventListener("touchstart", function () {
        testimonialTrack.style.animationPlayState = "paused";
    });

    testimonialTrack.addEventListener("touchend", function () {
        testimonialTrack.style.animationPlayState = "running";
    });
}


/* =========================================
   6. WHATSAPP CONTACT DETAILS
========================================= */

const whatsappNumber = "2348138636905";

function openWhatsApp(message) {
    const whatsappURL =
        "https://wa.me/" +
        whatsappNumber +
        "?text=" +
        encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
}


/* =========================================
   7. APPOINTMENT BOOKING FORM
========================================= */

const appointmentForm = document.querySelector("#bookingForm");

if (appointmentForm) {
    appointmentForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#fullName")?.value.trim();
        const phone = document.querySelector("#phone")?.value.trim();
        const service = document.querySelector("#service")?.value;
        const date = document.querySelector("#preferredDate")?.value;
        const message = document.querySelector("#message")?.value.trim();

        if (!name || !phone || !service) {
            alert("Please complete all required appointment fields.");
            return;
        }

        const whatsappMessage =
            "HELLO GRACIOUS OPTICAL SERVICES\n\n" +
            "I would like to make an appointment.\n\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Service: " + service + "\n" +
            "Preferred Date: " + (date || "Not specified") + "\n" +
            "Additional Information: " + (message || "None") + "\n\n" +
            "Please confirm my appointment. Thank you.";

        openWhatsApp(whatsappMessage);
    });
}


/* =========================================
   8. CONTACT / ENQUIRY FORM
========================================= */

const contactForm = document.querySelector("#contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#contact-name")?.value.trim();
        const email = document.querySelector("#contact-email")?.value.trim();
        const phone = document.querySelector("#contact-phone")?.value.trim();
        const message = document.querySelector("#contact-message")?.value.trim();

        if (!name || !message) {
            alert("Please enter your name and message.");
            return;
        }

        const whatsappMessage =
            "GRACIOUS OPTICAL WEBSITE ENQUIRY\n\n" +
            "Name: " + name + "\n" +
            "Email: " + (email || "Not provided") + "\n" +
            "Phone: " + (phone || "Not provided") + "\n" +
            "Message: " + message;

        openWhatsApp(whatsappMessage);
    });
}

const emailForm = document.querySelector("#emailForm");

if (emailForm) {
    emailForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.querySelector("#email-name")?.value.trim();
        const senderEmail = document.querySelector("#email-address")?.value.trim();
        const message = document.querySelector("#email-message")?.value.trim();

        if (!name || !senderEmail || !message) {
            alert("Please enter your name, email address and message.");
            return;
        }

        const subject = "Website enquiry from " + name;
        const body =
            "Hello Gracious Optical Services,\n\n" +
            message + "\n\n" +
            "Name: " + name + "\n" +
            "Email: " + senderEmail;
        const mailtoURL =
            "mailto:graciousoptical19@gmail.com" +
            "?subject=" + encodeURIComponent(subject) +
            "&body=" + encodeURIComponent(body);

        window.location.href = mailtoURL;
    });
}


/* =========================================
   9. NEWSLETTER SUBSCRIPTION
========================================= */

const newsletterForm = document.querySelector("#newsletter-form");

if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.querySelector("#newsletter-email")?.value.trim();

        if (!email) {
            alert("Please enter your email address.");
            return;
        }

        const message =
            "Hello Gracious Optical Services. I would like to receive your updates.\n\n" +
            "My email address is: " + email;

        openWhatsApp(message);
    });
}


/* =========================================
   10. FAQ ACCORDION
========================================= */

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {
    question.addEventListener("click", function () {
        const answer = this.nextElementSibling;
        const isOpen = this.classList.contains("active");

        document.querySelectorAll(".faq-question").forEach(function (item) {
            item.classList.remove("active");

            if (item.nextElementSibling) {
                item.nextElementSibling.style.maxHeight = null;
            }
        });

        if (!isOpen && answer) {
            this.classList.add("active");
            answer.style.maxHeight = answer.scrollHeight + "px";
        }
    });
});


/* =========================================
   11. CURRENT YEAR IN FOOTER
========================================= */

const yearElement = document.querySelector("#current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


/* =========================================
   12. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.15
        }
    );

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });
}


/* =========================================
   13. IMAGE GALLERY LIGHTBOX
========================================= */

document.addEventListener("click", function (event) {
    if (!(event.target instanceof Element)) {
        return;
    }

    const image = event.target.closest(".gallery-item img");

    if (!image) {
        return;
    }

    const lightbox = document.createElement("div");
    lightbox.className = "gallery-lightbox";

    const enlargedImage = document.createElement("img");
    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt || "Gracious Optical gallery image";

    const closeButton = document.createElement("button");
    closeButton.className = "lightbox-close";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close image");

    const closeLightbox = function () {
        lightbox.remove();
        document.removeEventListener("keydown", closeOnEscape);
    };

    const closeOnEscape = function (keyEvent) {
        if (keyEvent.key === "Escape") {
            closeLightbox();
        }
    };

    lightbox.appendChild(closeButton);
    lightbox.appendChild(enlargedImage);
    document.body.appendChild(lightbox);

    closeButton.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", function (lightboxEvent) {
        if (lightboxEvent.target === lightbox) {
            closeLightbox();
        }
    });
    document.addEventListener("keydown", closeOnEscape);
});


/* =========================================
   14. WHATSAPP BUTTON
========================================= */

const whatsappButtons = document.querySelectorAll(".whatsapp-button");

whatsappButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
        event.preventDefault();

        openWhatsApp(
            "Hello Gracious Optical Services. I would like to make an enquiry about your optical services."
        );
    });
});


/* =========================================
   15. CONSOLE MESSAGE
========================================= */

console.log(
    "Gracious Optical Services website loaded successfully."
);



const opticalImages = [
  "https://images.squarespace-cdn.com/content/v1/5aa7182a1aef1d773b69638c/1674737496332-7FVZF3KO6MQ420V275Y0/Kevin%2BNorris%2BPhotography_Eyewear%2BProduct%2BPhotography-4.jpg",

  "https://www.peepers.com/cdn/shop/files/D-ShopMens_ca6917c4-b6ca-4a16-80ee-899065d4d526.png?v=1743514086&width=1920",

  "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=900&q=80",

  "https://denicolaseyewear.com/cdn/shop/files/oversize_2.webp?v=1762885309&width=3840",

  "https://blueplaneteyewear.com/cdn/shop/files/FREMONT_3-5_03_1000x.jpg?v=1776289974",

  "https://www.wooglasses.com/cdn/shop/files/99c3d20a5a2fde9afc9d74cb1c7cd4a5_800x600_crop_center.png?v=1776346275",

  "https://image.made-in-china.com/2f0j00SjAkZywlBNcs/New-Arrival-OEM-High-Quality-Full-Rim-PC-Varoius-Color-Rectangle-Frame-Reading-Glasses.jpg"
];

const opticalCollections = [
  {
    title: "Prescription Glasses",
    description: "Eyewear options for everyday vision needs."
  },
  {
    title: "Reading Glasses",
    description: "Comfortable eyewear for reading and close work."
  },
  {
    title: "Progressive Lenses",
    description: "Ask us about lenses for different viewing distances."
  },
  {
    title: "Bifocal Glasses",
    description: "Explore bifocal eyewear options."
  },
  {
    title: "Blue Light Glasses",
    description: "Explore eyewear designed for screen use."
  },
  {
    title: "Lightweight Frames",
    description: "Discover stylish and lightweight frame options."
  },
  {
    title: "Children's Glasses",
    description: "Ask us about eyewear options for children."
  },
  {
    title: "Fashion Frames",
    description: "Find a frame that complements your style."
  },
  {
    title: "Sunglasses",
    description: "Explore stylish sunglasses and frame options."
  },
  {
    title: "Anti-Glare Lenses",
    description: "Ask about available lens coatings."
  },
  {
    title: "Premium Frames",
    description: "Explore elegant and quality frame designs."
  },
  {
    title: "Optical Care",
    description: "Get assistance with your eyewear maintenance."
  }
];

const gallery = document.getElementById("opticalGallery");

if (gallery) {
  opticalCollections.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = "gallery-item";

    const slides = document.createElement("div");
    slides.className = "gallery-slides";

    // Each card gets four images from the online image pool.
    const cardImages = Array.from(
      { length: 4 },
      (_, imageIndex) =>
        opticalImages[(index + imageIndex) % opticalImages.length]
    );

    cardImages.forEach((imageUrl, imageIndex) => {
      const img = document.createElement("img");

      img.src = imageUrl;
      img.alt = `${item.title} eyewear photograph ${imageIndex + 1}`;
      img.loading = "lazy";
      img.decoding = "async";

      if (imageIndex === 0) {
        img.classList.add("active");
      }

      slides.appendChild(img);
    });

    const info = document.createElement("div");
    info.className = "gallery-info";

    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    const enquiry = document.createElement("a");
    enquiry.href =
      "https://wa.me/2348138636905?text=" +
      encodeURIComponent(
        `Hello Gracious Optical, I am interested in ${item.title}. Please provide more information.`
      );

    enquiry.target = "_blank";
    enquiry.rel = "noopener";
    enquiry.textContent = "Make an Enquiry";

    info.append(heading, description, enquiry);
    card.append(slides, info);
    gallery.appendChild(card);

    // Each card changes images independently.
    let currentImage = 0;

    setInterval(() => {
      const images = slides.querySelectorAll("img");

      images[currentImage].classList.remove("active");

      currentImage = (currentImage + 1) % images.length;

      images[currentImage].classList.add("active");
    }, 3500);
  });
}



document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("opticalPopAd");
  const closeButton = document.getElementById("closeOpticalPop");
  const footer = document.querySelector(".footer");

  if (!popup || !closeButton || !footer) return;

  const storageKey = "graciousOpticalPopShown";
  let previousFocus = null;
  let isOpen = false;

  function hasBeenShown() {
    try {
      return sessionStorage.getItem(storageKey) === "yes";
    } catch {
      return false;
    }
  }

  function markAsShown() {
    try {
      sessionStorage.setItem(storageKey, "yes");
    } catch {
      // Continue without session storage if unavailable.
    }
  }

  function openPopup() {
    if (isOpen || hasBeenShown()) return;

    isOpen = true;
    previousFocus = document.activeElement;

    popup.hidden = false;
    popup.setAttribute("aria-hidden", "false");

    requestAnimationFrame(() => {
      popup.classList.add("is-visible");
      closeButton.focus();
    });

    markAsShown();
  }

  function closePopup() {
    if (!isOpen) return;

    isOpen = false;
    popup.classList.remove("is-visible");
    popup.setAttribute("aria-hidden", "true");

    setTimeout(() => {
      popup.hidden = true;

      if (previousFocus && previousFocus.focus) {
        previousFocus.focus();
      }
    }, 450);
  }

  closeButton.addEventListener("click", closePopup);

  popup.addEventListener("click", event => {
    if (event.target === popup) {
      closePopup();
    }
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && isOpen) {
      closePopup();
    }
  });

  // Show the popup as the visitor approaches the footer.
  if ("IntersectionObserver" in window) {
    const footerObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          openPopup();
          footerObserver.disconnect();
        }
      });
    }, {
      root: null,
      rootMargin: "0px 0px 180px 0px",
      threshold: 0
    });

    footerObserver.observe(footer);
  } else {
    // Fallback for older browsers.
    window.addEventListener("scroll", () => {
      const footerPosition = footer.getBoundingClientRect();

      if (footerPosition.top < window.innerHeight + 180) {
        openPopup();
      }
    }, { passive: true });
  }
});



/* ==========================================
   GRACIOUS OPTICAL PRELOADER CONTROLLER
========================================== */

(() => {
  const loader = document.getElementById("graciousLoader");

  if (!loader) return;

  const startTime = Date.now();
  const minimumDisplayTime = 1000;
  const maximumDisplayTime = 10000;

  let finished = false;

  function hideLoader() {
    if (finished) return;
    finished = true;

    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, minimumDisplayTime - elapsed);

    setTimeout(() => {
      loader.classList.add("loader-hidden");
      loader.setAttribute("aria-hidden", "true");

      setTimeout(() => {
        loader.remove();
      }, 900);

    }, remaining);
  }

  // Normal loading completion
  if (document.readyState === "complete") {
    hideLoader();
  } else {
    window.addEventListener("load", hideLoader, { once: true });
  }

  // Safety fallback for unusually slow connections
  setTimeout(hideLoader, maximumDisplayTime);

})();


document.addEventListener("DOMContentLoaded", function () {
    const overlay = document.getElementById("goSpinOverlay");
    const closeBtn = document.getElementById("goSpinClose");
    const spinBtn = document.getElementById("goSpinBtn");
    const winBox = document.getElementById("goWinBox");
    const canvas = document.getElementById("goWheelCanvas");
    const wheelWrap = overlay.querySelector(".go-wheel-wrap");
    const balloonLayer = document.getElementById("goBalloonLayer");
    const ctx = canvas.getContext("2d");

    // 6 Slices — Index 0 is the guaranteed winning slice
    const slices = [
      { label: "FREE Liquid\nLens Cleaner", color: "#047857", text: "#ffffff" },
      { label: "15% Off\nDesigner Frames", color: "#b91c1c", text: "#ffffff" },
      { label: "Free Frame\nAdjustment", color: "#d97706", text: "#ffffff" },
      { label: "10% Off\nLens Fitting", color: "#1e3a8a", text: "#ffffff" },
      { label: "Free Microfiber\nCloth", color: "#0f766e", text: "#ffffff" },
      { label: "Holiday Eye\nCheck Deal", color: "#991b1b", text: "#ffffff" }
    ];

    const sliceCount = slices.length;
    const arc = (2 * Math.PI) / sliceCount;
    const radius = canvas.width / 2;

    // Draw the wheel
    function drawWheel() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < sliceCount; i++) {
        const angle = i * arc;
        ctx.beginPath();
        ctx.fillStyle = slices[i].color;
        ctx.moveTo(radius, radius);
        ctx.arc(radius, radius, radius, angle, angle + arc);
        ctx.closePath();
        ctx.fill();

        ctx.save();
        ctx.translate(radius, radius);
        ctx.rotate(angle + arc / 2);
        ctx.textAlign = "right";
        ctx.fillStyle = slices[i].text;
        ctx.font = "bold 11.5px system-ui, sans-serif";

        const lines = slices[i].label.split("\n");
        lines.forEach((line, idx) => {
          const yOffset = (idx - (lines.length - 1) / 2) * 14;
          ctx.fillText(line, radius - 14, yOffset + 4);
        });
        ctx.restore();
      }
    }

    drawWheel();

    // Show once per session; the versioned key lets this repaired popup appear for existing sessions.
    if (!sessionStorage.getItem("goSpinSeen_20261128")) {
      setTimeout(() => {
        overlay.hidden = false;
        requestAnimationFrame(() => overlay.classList.add("active"));
        sessionStorage.setItem("goSpinSeen_20261128", "1");
      }, 6500);
    }

    function closeSpinPopup() {
      overlay.classList.remove("active");
      setTimeout(() => {
        overlay.hidden = true;
      }, 350);
    }

    closeBtn.addEventListener("click", closeSpinPopup);
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeSpinPopup();
    });

    // Balloon celebration generator
    function launchBalloons() {
      const colors = ["#ef4444", "#10b981", "#f59e0b", "#3b82f6", "#ec4899", "#eab308"];
      for (let i = 0; i < 28; i++) {
        const balloon = document.createElement("div");
        balloon.className = "go-balloon";
        balloon.style.left = Math.random() * 94 + "vw";
        balloon.style.backgroundColor = colors[i % colors.length];
        balloon.style.setProperty("--dur", (3.6 + Math.random() * 2.2).toFixed(2) + "s");
        balloon.style.setProperty("--sway", (Math.random() * 44 - 22).toFixed(0) + "px");
        balloon.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
        balloonLayer.appendChild(balloon);

        setTimeout(() => balloon.remove(), 6500);
      }
    }

    // Spin logic — rigged cleanly so pointer at top (270deg) always lands on Slice 0
    let hasSpun = false;
    spinBtn.addEventListener("click", function () {
      if (hasSpun) return;
      hasSpun = true;
      spinBtn.disabled = true;
      spinBtn.textContent = "Spinning...";

      // Slice 0 spans 0deg to 60deg (center at 30deg).
      // Top pointer is at 270deg, so rotating wheel to 240deg places Slice 0 center under the pointer.
      const fullSpins = 6 * 360;
      const targetAngle = fullSpins + 240;

      canvas.style.transform = `rotate(${targetAngle}deg)`;

      setTimeout(() => {
        spinBtn.style.display = "none";
        wheelWrap.hidden = true;
        winBox.classList.add("show");
        launchBalloons();
      }, 4700);
    });

    
  // Collect visitor phone number for Bulk SMS list and forward to your WhatsApp
    const smsForm = document.getElementById("goSmsLeadForm");
    const phoneInput = document.getElementById("goVisitorPhone");
    const statusText = document.getElementById("goSmsStatus");

    if (smsForm) {
      smsForm.addEventListener("submit", function (e) {
        e.preventDefault();
        let raw = phoneInput.value.trim().replace(/\s+/g, "");

        // Normalize Nigerian numbers (080... -> +23480...)
        if (raw.startsWith("0") && raw.length === 11) {
          raw = "+234" + raw.slice(1);
        } else if (raw.startsWith("234") && raw.length === 13) {
          raw = "+" + raw;
        }

        if (!/^\+234\d{10}$/.test(raw)) {
          statusText.style.color = "#b91c1c";
          statusText.textContent = "Please enter a valid 11-digit Nigerian phone number.";
          return;
        }

        statusText.style.color = "#047857";
        statusText.textContent = "✅ Opening WhatsApp to register your number...";

        const msg = encodeURIComponent(
          `(Gracious Optical Services):\nPhone: ${raw}\nRequest: Congratulations! I won a prize from your website spin wheel. Please add me to the list.`
        );
        window.open(`https://wa.me/2347040624596?text=${msg}`, "_blank", "noopener");
        phoneInput.value = "";
      });
    }


    
  });
