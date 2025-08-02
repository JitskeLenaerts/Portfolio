document.addEventListener("DOMContentLoaded", function () {
  // =======================================================
  // TYPING EFFECT FOR HERO SECTION
  // =======================================================

  const textToType = `Hello, I'm Jitske Lenaerts`;
  const typingSpeed = 130;
  const typingElement = document.getElementById("typing-effect");
  let isTyping = false;

  function typeText() {
    let charIndex = 0;
    const type = () => {
      if (charIndex < textToType.length) {
        typingElement.textContent += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
      } else {
        isTyping = false;
      }
    };
    type();
  }

  function initiateTypingEffect() {
    if (!isTyping) {
      isTyping = true;
      typeText();
    }
  }

  // =======================================================
  // DYNAMIC AGE CALCULATION
  // =======================================================

  function calculateAge() {
    const birthDate = new Date(2003, 10, 21); 
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // If birthday hasn't occurred this year yet, subtract 1 from age
    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    const ageElement = document.getElementById("age");
    if (ageElement) {
      ageElement.textContent = age;
    }
  }

  // =======================================================
  // MOBILE NAVIGATION HANDLER
  // =======================================================

  function initializeMobileNavigation() {
    const offcanvasElement = document.getElementById("offcanvasNavbar");
    if (offcanvasElement) {
      const offcanvas = new bootstrap.Offcanvas(offcanvasElement);
      const navLinks = offcanvasElement.querySelectorAll(".nav-link");

      navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
          // Timeout ensures the link navigation happens before offcanvas tries to hide
          // which can sometimes conflict on fast clicks.
          setTimeout(() => {
            offcanvas.hide();
          }, 100);
        });
      });
    }
  }

  // =======================================================
  // SMOOTH SCROLL NAVIGATION
  // =======================================================

  function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        // Only prevent default if it's an internal hash link
        if (this.getAttribute("href").length > 1) {
          e.preventDefault();
          const targetElement = document.querySelector(
            this.getAttribute("href")
          );
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: "smooth",
            });
          }
        }
      });
    });
  }
  function initializeSidebarNavTooltipTimeout() {
    // Only run on devices that support touch or pointer events (tablet/desktop)
    const navLinks = document.querySelectorAll("#mainNav .vlink");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        const span = this.querySelector("span");
        if (span) {
          span.style.opacity = "1";
          setTimeout(() => {
            span.style.opacity = "";
          }, 1000); // 1 second
        }
      });
    });
  }

  function initializeSkillTooltipTimeout() {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      document.querySelectorAll(".skill-item").forEach((skill) => {
        skill.addEventListener("click", function (e) {
          const name = this.querySelector(".skill-name");
          if (name) {
            name.style.opacity = "1";
            if (name._timeout) clearTimeout(name._timeout);
            name._timeout = setTimeout(() => {
              name.style.opacity = "";
              name._timeout = null;
            }, 1000);
          }
        });
      });

      // Hide all skill tooltips on scroll or touchmove
      function hideAllSkillTooltips() {
        document.querySelectorAll(".skill-name").forEach((name) => {
          name.style.opacity = "";
          if (name._timeout) {
            clearTimeout(name._timeout);
            name._timeout = null;
          }
        });
      }
      window.addEventListener("scroll", hideAllSkillTooltips);
      window.addEventListener("touchmove", hideAllSkillTooltips);

      // Hide all skill tooltips on document click/touch if not on a skill-item
      function hideAllSkillTooltipsOnDoc(e) {
        if (e.target.closest && e.target.closest('.skill-item')) return;
        hideAllSkillTooltips();
      }
      document.addEventListener('click', hideAllSkillTooltipsOnDoc);
      document.addEventListener('touchstart', hideAllSkillTooltipsOnDoc);
    }
  }
  initializeSkillTooltipTimeout();
  initializeSidebarNavTooltipTimeout();
  initiateTypingEffect();
  calculateAge();
  initializeMobileNavigation();
  initializeSmoothScroll();
});
