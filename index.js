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
        // Only prevent default if it's an internal hash link
        if (this.getAttribute("href").length > 1) {
          e.preventDefault();
          const targetElement = document.querySelector(
            this.getAttribute("href"),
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

  const skillsData = {
    programming: [
      {
        name: "HTML5",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
        level: "Advanced",
        progress: 85,
      },
      {
        name: "CSS3",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
        level: "Proficient",
        progress: 75,
      },
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        level: "Proficient",
        progress: 75,
      },
      {
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        level: "Intermediate",
        progress: 60,
      },
      {
        name: "Python",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
        level: "Intermediate",
        progress: 55,
      },
      {
        name: "PHP",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
        level: "Intermediate",
        progress: 50,
      },
      {
        name: "C#",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
        level: "Basic",
        progress: 25,
      },
    ],
    frameworks: [
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        level: "Advanced",
        progress: 90,
      },
      {
        name: "Laravel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
        level: "Proficient",
        progress: 75,
      },
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
        level: "Proficient",
        progress: 75,
      },
      {
        name: "Angular",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg",
        level: "Proficient",
        progress: 75,
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
        level: "Proficient",
        progress: 75,
      },
      {
        name: ".NET",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg",
        level: "Intermediate",
        progress: 45,
      },
      {
        name: "Vue.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
        level: "Learning",
        progress: 35,
      },
    ],
    database: [
      {
        name: "Windows",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg",
        level: "Advanced",
        progress: 85,
      },
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        level: "Proficient",
        progress: 65,
      },
      {
        name: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
        level: "Basic",
        progress: 25,
      },
    ],
    cms: [
      {
        name: "Craft CMS",
        icon: "https://cdn.jsdelivr.net/gh/simple-icons/simple-icons@latest/icons/craftcms.svg",
        level: "Basic",
        progress: 25,
      },
    ]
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
            <span class="skill-percentage">${skill.level}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderSkills(category, containerId) {
    const container = document.getElementById(containerId);
    if (container && skillsData[category]) {
      container.innerHTML = skillsData[category].map(createSkillItem).join("");
    }
  }

  renderSkills("programming", "skills-programming");
  renderSkills("frameworks", "skills-frameworks");
  renderSkills("database", "skills-database");
  renderSkills("cms", "skills-cms");

  initializeSkillTooltipTimeout();
  initializeSidebarNavTooltipTimeout();
  initiateTypingEffect();
  calculateAge();
  initializeMobileNavigation();
  initializeSmoothScroll();
});
