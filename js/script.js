// Smooth scroll for navbar on scroll
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// Intersection Observer for scroll animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);

document
  .querySelectorAll(".animate-on-scroll")
  .forEach((el) => observer.observe(el));

// Smooth scroll for anchor links with custom easing animation
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function smoothScrollTo(target, duration = 800) {
  const startPosition = window.scrollY;
  const targetPosition = target.offsetTop - 100; // Account for navbar height
  const distance = targetPosition - startPosition;
  let start = null;

  function animation(currentTime) {
    if (start === null) start = currentTime;
    const elapsed = currentTime - start;
    const progress = Math.min(elapsed / duration, 1);
    const ease = easeInOutCubic(progress);

    window.scrollTo(0, startPosition + distance * ease);

    if (progress < 1) {
      requestAnimationFrame(animation);
    }
  }

  requestAnimationFrame(animation);
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Check if target exists before preventing default
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      const targetElement = document.querySelector(href);
      smoothScrollTo(targetElement);
    }
  });
});

// Add smooth transitions to buttons on click
const buttons = document.querySelectorAll(
  ".btn-primary, .btn-secondary, .submit-btn, .cta-btn",
);
buttons.forEach((button) => {
  button.addEventListener("click", function (e) {
    // Create ripple effect
    const ripple = document.createElement("span");
    ripple.style.position = "absolute";
    ripple.style.pointerEvents = "none";

    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.left = x + "px";
    ripple.style.top = y + "px";
    ripple.style.width = size + "px";
    ripple.style.height = size + "px";
    ripple.style.borderRadius = "50%";
    ripple.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
    ripple.style.animation = "rippleAnimation 0.6s ease-out";

    this.style.position = "relative";
    this.style.overflow = "hidden";
    this.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
  });
});

// Add ripple animation to stylesheet dynamically
if (!document.querySelector("style[data-ripple]")) {
  const style = document.createElement("style");
  style.setAttribute("data-ripple", "true");
  style.textContent = `
    @keyframes rippleAnimation {
      to {
        transform: scale(4);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Smooth form input interactions
const formInputs = document.querySelectorAll(
  ".form-group input, .form-group select, .form-group textarea",
);
formInputs.forEach((input) => {
  input.addEventListener("focus", function () {
    this.parentElement.style.transition = "all 0.3s ease";
  });

  input.addEventListener("blur", function () {
    this.parentElement.style.transition = "all 0.3s ease";
  });
});

// Add smooth scroll behavior to internal page navigation
document.addEventListener("DOMContentLoaded", () => {
  // Smooth scroll on page load if there's a hash
  if (window.location.hash) {
    const target = document.querySelector(window.location.hash);
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    }
  }
});

// Enhanced form submission with smooth feedback
document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", function (e) {
    const submitBtn = this.querySelector(".submit-btn");
    if (submitBtn) {
      submitBtn.style.transition = "all 0.3s ease";
      submitBtn.disabled = true;

      // Simulate form processing
      const originalText = submitBtn.textContent;
      submitBtn.textContent = "Processing...";
      submitBtn.style.opacity = "0.7";

      // Re-enable after a short delay
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = "1";
        submitBtn.disabled = false;
      }, 1500);
    }
  });
});

// Smooth hover effects on cards
const cards = document.querySelectorAll(".area-card, .testimonial-card");
cards.forEach((card) => {
  card.addEventListener("mouseenter", function () {
    this.style.transition = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
  });

  card.addEventListener("mouseleave", function () {
    this.style.transition = "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
  });
});

// Add smooth animations to stat numbers on scroll into view
const statNumbers = document.querySelectorAll(".stat-number, .result-number");
const statsObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = "true";
        animateNumber(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

statNumbers.forEach((num) => statsObserver.observe(num));

function animateNumber(element) {
  const text = element.textContent;
  const number = parseInt(text.replace(/\D/g, ""));
  const duration = 1.5;
  const start = Date.now();

  const animate = () => {
    const elapsed = (Date.now() - start) / 1000;
    const progress = Math.min(elapsed / duration, 1);

    if (text.includes("+")) {
      element.textContent = Math.floor(number * progress) + "+";
    } else if (text.includes("K")) {
      element.textContent = Math.floor(number * progress) + "K";
    } else if (text.includes("%")) {
      element.textContent = Math.floor(number * progress) + "%";
    } else if (text.includes("M")) {
      element.textContent = (number * progress).toFixed(0) + "M";
    } else {
      element.textContent = Math.floor(number * progress);
    }

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      element.textContent = text;
    }
  };

  animate();
}

// Add scroll padding to account for fixed navbar
document.documentElement.style.scrollPaddingTop = "120px";

// Smooth transitions for mobile menu button
const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener("click", function () {
    this.style.transition = "all 0.3s ease";
    this.style.transform = "scale(0.95)";
    setTimeout(() => {
      this.style.transform = "scale(1)";
    }, 100);
  });
}

// Add page visibility change smooth transition
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    document.body.style.transition = "opacity 0.3s ease";
    document.body.style.opacity = "0.8";
  } else {
    document.body.style.transition = "opacity 0.3s ease";
    document.body.style.opacity = "1";
  }
});
