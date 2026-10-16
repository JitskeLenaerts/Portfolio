window.dataLayer = window.dataLayer || [];
function gtag() {
  dataLayer.push(arguments);
}
gtag("js", new Date());
gtag("config", "G-MX7MEM59RR");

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
        const href = this.getAttribute("href");
        // Only handle genuine in-page hash links. The href can change
        // after binding (e.g. the email button becomes a mailto:), so
        // re-check at click time instead of trusting the initial value.
        if (href && href.startsWith("#") && href.length > 1) {
          e.preventDefault();
          const targetElement = document.querySelector(href);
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
        if (e.target.closest && e.target.closest(".skill-item")) return;
        hideAllSkillTooltips();
      }
      document.addEventListener("click", hideAllSkillTooltipsOnDoc);
      document.addEventListener("touchstart", hideAllSkillTooltipsOnDoc);
    }
  }
  // =======================================================
  // DYNAMIC SKILLS RENDERING
  // =======================================================

  // The level label is derived from the percentage, so each skill only needs a number.
  const SKILL_LEVELS = [
    { min: 81, label: "Advanced" },
    { min: 61, label: "Proficient" },
    { min: 41, label: "Intermediate" },
    { min: 26, label: "Learning" },
    { min: 0, label: "Basic" },
  ];

  const levelFor = (progress) =>
    SKILL_LEVELS.find((level) => progress >= level.min).label;

  // Icon helpers keep the skill list short and readable.
  const devicon = (path) =>
    `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;
  const simpleicon = (name) =>
    `https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/${name}.svg`;

  const skillsData = {
    programming: [
      { name: "HTML5", icon: devicon("html5/html5-original"), progress: 85 },
      { name: "CSS3", icon: devicon("css3/css3-original"), progress: 75 },
      { name: "JavaScript", icon: devicon("javascript/javascript-original"), progress: 75 },
      { name: "Java", icon: devicon("java/java-original"), progress: 55 },
      { name: "Python", icon: devicon("python/python-original"), progress: 55 },
      { name: "PHP", icon: devicon("php/php-original"), progress: 50 },
      { name: "C#", icon: devicon("csharp/csharp-original"), progress: 25 },
    ],
    frameworks: [
      { name: "Git", icon: devicon("git/git-original"), progress: 90 },
      { name: "Laravel", icon: devicon("laravel/laravel-original"), progress: 75 },
      { name: "Bootstrap", icon: devicon("bootstrap/bootstrap-original"), progress: 75 },
      { name: "Angular", icon: devicon("angular/angular-original"), progress: 75 },
      { name: "Tailwind CSS", icon: devicon("tailwindcss/tailwindcss-original"), progress: 75 },
      { name: ".NET", icon: devicon("dot-net/dot-net-original"), progress: 45 },
      { name: "Vue.js", icon: devicon("vuejs/vuejs-original"), progress: 35 },
    ],
    database: [
      { name: "Windows", icon: devicon("windows11/windows11-original"), progress: 85 },
      { name: "MySQL", icon: devicon("mysql/mysql-original"), progress: 65 },
      { name: "Linux", icon: devicon("linux/linux-original"), progress: 25 },
    ],
    cms: [
      { name: "Craft CMS", icon: simpleicon("craftcms"), progress: 25 },
    ],
  };

  function createSkillItem(skill) {
    const width = Math.max(0, Math.min(100, Number(skill.progress) || 0));
    return `
      <div class="skill-item-professional">
        <div class="skill-icon-pro">
          <img src="${skill.icon}" alt="${skill.name}" />
        </div>
        <div class="skill-info">
          <span class="skill-name-pro">${skill.name}</span>
          <div class="skill-level">
            <div class="skill-bar">
              <div class="skill-progress" style="width: ${width}%;"></div>
            </div>
            <span class="skill-percentage">${levelFor(width)}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderSkills(category) {
    const container = document.getElementById(`skills-${category}`);
    if (container) {
      container.innerHTML = skillsData[category].map(createSkillItem).join("");
    }
  }

  Object.keys(skillsData).forEach(renderSkills);

  // =======================================================
  // "OPEN TO WORK" TERMINAL — CLOSE BUTTON EASTER EGG (fake BSOD)
  // =======================================================

  function initializeOpenToWorkEasterEgg() {
    const terminal = document.querySelector(".otw-terminal");
    if (!terminal) return;
    const closeBtn = terminal.querySelector(".otw-close");
    if (!closeBtn) return;

    let crashing = false;

    closeBtn.addEventListener("click", function () {
      if (crashing) return;
      crashing = true;
      terminal.classList.add("otw-crashed");

      const bsod = document.createElement("div");
      bsod.className = "otw-bsod";
      bsod.innerHTML =
        '<div class="otw-bsod-face">:(</div>' +
        '<p class="otw-bsod-text">This developer ran into an opportunity and is now <b>open to work</b>.</p>' +
        '<p class="otw-bsod-progress"><span class="otw-bsod-pct">0</span>% complete · collecting offers</p>' +
        '<p class="otw-bsod-hint">Hire Jitske to resolve this issue.</p>';
      terminal.appendChild(bsod);

      const pct = bsod.querySelector(".otw-bsod-pct");
      let progress = 0;
      const counter = setInterval(function () {
        progress += Math.floor(Math.random() * 9) + 3;
        if (progress >= 100) {
          progress = 100;
          clearInterval(counter);
          setTimeout(reboot, 1200);
        }
        pct.textContent = progress;
      }, 400);

      function reboot() {
        bsod.classList.add("reboot");
        bsod.innerHTML = '<div class="otw-bsod-reboot">Rebooting…</div>';
        setTimeout(function () {
          bsod.remove();
          terminal.classList.remove("otw-crashed");
          crashing = false;
        }, 1900);
      }
    });
  }

  // =======================================================
  // EMAIL LINK (lightly obfuscated to deter scraping bots)
  // =======================================================

  // The address is set at runtime instead of being hard-coded in the
  // HTML, so it isn't sitting in the page source for simple scraping bots.
  function initializeEmailLink() {
    const emailLink = document.getElementById("email-link");
    if (!emailLink) return;

    const address = "jitske.lenaerts@alpinedigital.be";
    emailLink.setAttribute("href", "mailto:" + address);
  }

  initializeSkillTooltipTimeout();
  initializeSidebarNavTooltipTimeout();
  initiateTypingEffect();
  calculateAge();
  initializeMobileNavigation();
  initializeSmoothScroll();
  initializeOpenToWorkEasterEgg();
  initializeEmailLink();
});
