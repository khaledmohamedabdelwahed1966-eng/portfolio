/**
 * Khaled Abd Elwahed — Portfolio Interactivity (Vanilla JS)
 * Handles theme toggling, mobile navigation, smooth scrolling,
 * active link highlighting, scroll reveal animations, verified counters,
 * project concept preview modal, contact form demonstration, and footer year.
 */

(function () {
  "use strict";

  const root = document.documentElement;
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* --------------------------------------------------------------------------
     1. Dynamic Copyright Year
     -------------------------------------------------------------------------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* --------------------------------------------------------------------------
     2. Dark / Light Theme Toggle (Dark Mode Default)
     -------------------------------------------------------------------------- */
  const themeToggle = document.getElementById("theme-toggle");
  const THEME_STORAGE_KEY = "kae-portfolio-theme";

  function applyTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    root.setAttribute("data-theme", normalized);

    if (themeToggle) {
      const isLight = normalized === "light";
      const labelEl = themeToggle.querySelector(".theme-label");
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
      if (labelEl) {
        labelEl.textContent = isLight ? "Dark" : "Light";
      }
    }
  }

  function getStoredTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "light" || saved === "dark" ? saved : "dark";
    } catch (_) {
      return "dark";
    }
  }

  applyTheme(getStoredTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch (_) {
        // Ignore storage errors in restricted browsing contexts
      }
    });
  }

  /* --------------------------------------------------------------------------
     3. Mobile Navigation Menu
     -------------------------------------------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenuOpen(isOpen) {
    if (!navToggle || !mobileMenu) return;
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
    mobileMenu.hidden = !isOpen;
  }

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", () => {
      const isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMobileMenuOpen(!isCurrentlyOpen);
    });

    mobileMenu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        setMobileMenuOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
        navToggle.focus();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 900 && !mobileMenu.hidden) {
        setMobileMenuOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Smooth Internal Anchor Scrolling
     -------------------------------------------------------------------------- */
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;

    // Ignore project placeholder links handled by modal and editable social placeholders
    if (
      link.classList.contains("project-link") ||
      link.classList.contains("social-placeholder")
    ) {
      return;
    }

    const hash = link.getAttribute("href");
    if (!hash || hash === "#") return;

    const target = document.querySelector(hash);
    if (!target) return;

    event.preventDefault();
    const behavior = reducedMotionQuery.matches ? "auto" : "smooth";
    target.scrollIntoView({ behavior, block: "start" });

    if (window.history && window.history.pushState) {
      window.history.pushState(null, "", hash);
    }
  });

  /* --------------------------------------------------------------------------
     5. Header Scroll Shadow & Back-to-Top Button
     -------------------------------------------------------------------------- */
  const siteHeader = document.getElementById("site-header");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScrollUI() {
    const scrollY = window.scrollY || window.pageYOffset;

    if (siteHeader) {
      siteHeader.classList.toggle("is-scrolled", scrollY > 16);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 420);
    }
  }

  window.addEventListener("scroll", handleScrollUI, { passive: true });
  handleScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotionQuery.matches ? "auto" : "smooth",
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Active Navigation Link Highlighting (Scrollspy)
     -------------------------------------------------------------------------- */
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));
  const navSectionIds = Array.from(
    new Set(
      navLinks
        .map((link) => link.getAttribute("href"))
        .filter((href) => href && href.startsWith("#"))
        .map((href) => href.slice(1))
    )
  );
  const trackedSections = navSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNavLink(activeId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", isMatch);
      if (isMatch) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActiveSectionOnScroll() {
    if (!trackedSections.length) return;
    const offset = 130;
    const scrollPos = (window.scrollY || window.pageYOffset) + offset;

    let currentId = trackedSections[0].id;
    for (const section of trackedSections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    // Highlight Contact when scrolled to the very bottom of the document
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      currentId = trackedSections[trackedSections.length - 1].id;
    }

    setActiveNavLink(currentId);
  }

  window.addEventListener("scroll", updateActiveSectionOnScroll, { passive: true });
  updateActiveSectionOnScroll();

  /* --------------------------------------------------------------------------
     7. Scroll-Based Fade-In Animations
     -------------------------------------------------------------------------- */
  const revealElements = document.querySelectorAll(".reveal");

  if (
    revealElements.length &&
    "IntersectionObserver" in window &&
    !reducedMotionQuery.matches
  ) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
    );

    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }

  /* --------------------------------------------------------------------------
     8. Verified Structural Counters (Respecting Reduced Motion)
     -------------------------------------------------------------------------- */
  const counterElements = document.querySelectorAll(".counter[data-target]");

  function animateCounter(el) {
    const target = Number.parseInt(el.dataset.target || "0", 10);
    if (!Number.isFinite(target) || target <= 0) return;

    if (reducedMotionQuery.matches) {
      el.textContent = String(target);
      return;
    }

    const duration = 700;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }

    window.requestAnimationFrame(step);
  }

  if (counterElements.length) {
    if ("IntersectionObserver" in window && !reducedMotionQuery.matches) {
      const counterObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counterElements.forEach((el) => counterObserver.observe(el));
    } else {
      counterElements.forEach((el) => {
        el.textContent = el.dataset.target || el.textContent;
      });
    }
  }

  /* --------------------------------------------------------------------------
     9. Project Concept Preview Modal & Placeholder Links
     -------------------------------------------------------------------------- */
  const modal = document.getElementById("project-modal");
  const modalTitle = document.getElementById("modal-title");
  const modalType = document.getElementById("modal-type");
  const modalDesc = document.getElementById("modal-desc");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalDismissBtn = document.getElementById("modal-dismiss");
  let lastFocusedTrigger = null;

  function openProjectModal(trigger) {
    if (!modal || !modalTitle || !modalType || !modalDesc) return;
    lastFocusedTrigger = trigger;
    modalTitle.textContent = trigger.dataset.projectTitle || "Portfolio Concept";
    modalType.textContent = trigger.dataset.projectType || "Portfolio Concept";
    modalDesc.textContent = trigger.dataset.projectDesc || "";
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  document.querySelectorAll(".project-link").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      openProjectModal(link);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalDismissBtn) modalDismissBtn.addEventListener("click", closeProjectModal);

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !modal.hidden) {
        closeProjectModal();
      }
    });
  }

  // Prevent jumping on editable social placeholder pills
  document.querySelectorAll(".social-placeholder").forEach((placeholder) => {
    placeholder.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });

  /* --------------------------------------------------------------------------
     10. Contact Form Front-End Demonstration Feedback
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formFeedback.className = "form-feedback";

      const fullName = contactForm.elements.fullName.value.trim();
      const email = contactForm.elements.emailAddress.value.trim();
      const subject = contactForm.elements.subject.value.trim();
      const message = contactForm.elements.message.value.trim();

      if (!fullName || !email || !subject || !message) {
        formFeedback.classList.add("is-error");
        formFeedback.textContent = "Please complete all required fields before submitting.";
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        formFeedback.classList.add("is-error");
        formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      formFeedback.classList.add("is-info");
      formFeedback.textContent =
        "Demonstration Notice: This front-end form does not send messages without a backend service. Please email khaledmohamedabdelwahed1966@gmail.com or message via WhatsApp (01001128864).";
    });
  }
})();
