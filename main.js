(() => {
  "use strict";

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = new Date().getFullYear();

  const animatedItems = document.querySelectorAll(
    ".section-heading, .center-heading, .about-text, .skill-card, .project-card, .timeline-item, .credential, .extra-card, .contact-panel"
  );

  if ("IntersectionObserver" in window) {
    animatedItems.forEach((item) => item.classList.add("reveal"));
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    animatedItems.forEach((item) => observer.observe(item));
  }

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("visible", window.scrollY > 450);
    }, { passive: true });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const portrait = document.querySelector(".portrait-shape");
  if (portrait && window.matchMedia("(pointer: fine)").matches) {
    portrait.addEventListener("mousemove", (event) => {
      const bounds = portrait.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portrait.style.transform = `rotateY(${x * 12 - 5}deg) rotateX(${-y * 9 + 2}deg) translateZ(8px)`;
    });
    portrait.addEventListener("mouseleave", () => {
      portrait.style.transform = "rotateY(-5deg) rotateX(2deg)";
    });
  }
})();