
/* ==========================================
   GRACIOUS OPTICAL
   ABOUT SECTION SCROLL ANIMATION
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const about = document.querySelector(".about-premium");

  if (!about) return;

  const revealElements = about.querySelectorAll("[data-reveal]");

  // Activate animation styles only when JS is available
  document.documentElement.classList.add("js-reveal");

  // Accessibility: show everything without motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {

    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });

    return;
  }

  // Fallback for browsers without IntersectionObserver
  if (!("IntersectionObserver" in window)) {

    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");

        // Stop observing after the entrance animation
        obs.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -60px 0px"
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });

});


/* ==========================================
   GRACIOUS OPTICAL
   PURPOSE SECTION REVEAL CONTROLLER
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const section = document.querySelector(".purpose-premium");

  if (!section) return;

  const elements = section.querySelectorAll(
    "[data-purpose-reveal]"
  );

  document.documentElement.classList.add("js-purpose");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (reducedMotion.matches ||
      !("IntersectionObserver" in window)) {

    elements.forEach(element => {
      element.classList.add("is-visible");
    });

    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add("is-visible");

        obs.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  });

  elements.forEach(element => {
    observer.observe(element);
  });

});


document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".values-premium");

  if (!section) return;

  const heading = section.querySelector("[data-value-reveal]");
  const cards = section.querySelectorAll("[data-value-card]");
  const elements = [heading, ...cards].filter(Boolean);

  document.documentElement.classList.add("js-values");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.14,
    rootMargin: "0px 0px -45px 0px"
  });

  elements.forEach(element => observer.observe(element));
});



document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".services-premium");

  if (!section) return;

  const cards = section.querySelectorAll("[data-service-card]");
  const otherElements = section.querySelectorAll("[data-service-reveal]");
  const elements = [...otherElements, ...cards];

  document.documentElement.classList.add("js-services");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elements.forEach(element => observer.observe(element));
});



document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".products-premium");

  if (!section) return;

  const revealElements = section.querySelectorAll(
    "[data-products-reveal]"
  );

  document.documentElement.classList.add("js-products");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    revealElements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -45px 0px"
  });

  revealElements.forEach(element => {
    observer.observe(element);
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".health-premium");

  if (!section) return;

  const elements = section.querySelectorAll(
    "[data-health-reveal], [data-health-card], [data-health-disclaimer]"
  );

  document.documentElement.classList.add("js-health");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  elements.forEach(element => {
    observer.observe(element);
  });
});



/* ==========================================
   GRACIOUS OPTICAL — FOUNDER REVEAL
   ========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".founder-premium");

  if (!section) return;

  const founderCopy = section.querySelector(".founder-copy");
  const readMoreButton = section.querySelector(".founder-read-more");

  if (founderCopy && readMoreButton) {
    readMoreButton.addEventListener("click", () => {
      const isExpanded = founderCopy.classList.toggle("is-expanded");
      readMoreButton.setAttribute("aria-expanded", String(isExpanded));
      readMoreButton.textContent = isExpanded ? "Read less" : "Read more";
    });
  }

  const elements = section.querySelectorAll("[data-founder-reveal]");

  document.documentElement.classList.add("js-founder");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -45px 0px"
  });

  elements.forEach(element => observer.observe(element));
});


/* ==========================================
   GRACIOUS OPTICAL
   GALLERY + TESTIMONIAL REVEALS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  const gallery = document.querySelector(".gallery-premium");
  const testimonials = document.querySelector(".testimonials-premium");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  // GALLERY REVEAL
  if (gallery) {
    const galleryElements = gallery.querySelectorAll(
      "[data-gallery-reveal]"
    );

    document.documentElement.classList.add("js-gallery");

    if (
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    ) {
      galleryElements.forEach(element =>
        element.classList.add("is-visible")
      );
    } else {
      const galleryObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -35px 0px"
        }
      );

      galleryElements.forEach(element =>
        galleryObserver.observe(element)
      );
    }
  }

  // TESTIMONIAL REVEAL
  if (testimonials) {
    document.documentElement.classList.add("js-testimonials");

    const testimonialElements = testimonials.querySelectorAll(
      "[data-testimonial-reveal], [data-testimonial-card]"
    );

    testimonialElements.forEach((element, index) => {
      if (element.hasAttribute("data-testimonial-card")) {
        element.style.setProperty(
          "--review-order",
          index
        );
      }
    });

    if (
      reducedMotion.matches ||
      !("IntersectionObserver" in window)
    ) {
      testimonialElements.forEach(element =>
        element.classList.add("is-visible")
      );
    } else {
      const testimonialObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -30px 0px"
        }
      );

      testimonialElements.forEach(element =>
        testimonialObserver.observe(element)
      );
    }
  }

});



/* ==========================================
   GRACIOUS OPTICAL
   APPOINTMENT SECTION REVEAL
========================================== */

document.addEventListener("DOMContentLoaded", () => {
  const section = document.querySelector(".appointment-premium");

  if (!section) return;

  const elements = section.querySelectorAll(
    "[data-appointment-reveal]"
  );

  document.documentElement.classList.add("js-appointment");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (
    reducedMotion.matches ||
    !("IntersectionObserver" in window)
  ) {
    elements.forEach(element => {
      element.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  elements.forEach(element => observer.observe(element));
});



/* =========================================
   GRACIOUS OPTICAL - FINAL SECTION REVEALS
========================================= */

document.addEventListener("DOMContentLoaded", () => {
  const root = document.documentElement;

  const revealItems = document.querySelectorAll(
    ".referrals-premium [data-final-reveal]," +
    ".faq-premium [data-final-reveal]," +
    ".contact-premium [data-final-reveal]," +
    ".footer-premium [data-final-reveal]," +
    ".referrals-premium [data-referral-card]"
  );

  // Fallback for browsers without IntersectionObserver
  if (!("IntersectionObserver" in window)) {
    revealItems.forEach(item => {
      item.classList.add("final-visible");
    });
    return;
  }

  // Respect reduced-motion preferences
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    revealItems.forEach(item => {
      item.classList.add("final-visible");
    });
    return;
  }

  root.classList.add("js-final-sections");

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("final-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  revealItems.forEach(item => observer.observe(item));

  // FAQ: allow only one answer to remain open at a time
  const faqItems = document.querySelectorAll(
    ".faq-premium .faq-list details"
  );

  faqItems.forEach(item => {
    item.addEventListener("toggle", () => {
      if (!item.open) return;

      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.open = false;
        }
      });
    });
  });

  // Automatic footer year
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
});

