document.addEventListener("DOMContentLoaded", function () {
  // =======================================================
  // NAVBAR LOADER (MODULAIR SYSTEEM)
  // =======================================================
  function loadNavbar() {
    const placeholder = document.getElementById("nav-placeholder");
    if (!placeholder) return Promise.resolve();

    return fetch("/navbar.html")
      .then((response) => {
        if (!response.ok) throw new Error("Navbar not found");
        return response.text();
      })
      .then((data) => {
        placeholder.innerHTML = data;

        // Initialiseer pas nadat HTML geladen is
        initializeNavigationLogic();
        initializeSidebarNavTooltipTimeout();
      })
      .catch((error) => console.error("Error loading navbar:", error));
  }

  // =======================================================
  // DE COMBINATIE FIX: NAVIGATION & SMOOTH SCROLL
  // =======================================================
  function initializeNavigationLogic() {
    const offcanvasElement = document.getElementById("offcanvasNavbar");
    let offcanvas = null;
    if (offcanvasElement) {
      offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasElement);
    }

    document.querySelectorAll('a[href*="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        const targetId = href.includes("#") ? href.split("#")[1] : null;
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          e.preventDefault();
          e.stopPropagation();

          // 1. Als we op mobiel zijn (offcanvas is open), sluit deze eerst
          if (offcanvasElement && offcanvasElement.classList.contains("show")) {
            offcanvas.hide();

            // Wacht tot de sluit-animatie van Bootstrap klaar is (300ms)
            // Dit voorkomt dat Bootstrap de scroll-positie reset
            setTimeout(() => {
              performScroll(targetElement, targetId);
            }, 350);
          } else {
            // 2. Op desktop: direct scrollen
            performScroll(targetElement, targetId);
          }
        }
      });
    });
  }

  function performScroll(targetElement, targetId) {
    const offset = 90; // Ruimte voor de sticky navbar
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    // Update URL zonder te springen
    history.pushState(null, null, `#${targetId}`);
  }

  // =======================================================
  // SMOOTH SCROLL NAVIGATION (Voorkomt 'springen' naar boven)
  // =======================================================
  function initializeNavigationLogic() {
    const offcanvasElement = document.getElementById("offcanvasNavbar");
    let offcanvas = null;
    if (offcanvasElement) {
      offcanvas = bootstrap.Offcanvas.getOrCreateInstance(offcanvasElement);
    }

    document.querySelectorAll('a[href*="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        const targetId = href.includes("#") ? href.split("#")[1] : null;
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
          e.preventDefault();
          e.stopPropagation();

          // 1. Als we op mobiel zijn (offcanvas is open), sluit deze eerst
          if (offcanvasElement && offcanvasElement.classList.contains("show")) {
            offcanvas.hide();

            // Wacht tot de sluit-animatie van Bootstrap klaar is (300ms)
            // Dit voorkomt dat Bootstrap de scroll-positie reset
            setTimeout(() => {
              performScroll(targetElement, targetId);
            }, 350);
          } else {
            // 2. Op desktop: direct scrollen
            performScroll(targetElement, targetId);
          }
        }
      });
    });
  }

  function performScroll(targetElement, targetId) {
    const offset = 90; // Ruimte voor de sticky navbar
    const elementPosition = targetElement.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });

    // Update URL zonder te springen
    history.pushState(null, null, `#${targetId}`);
  }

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
    if (typingElement && !isTyping) {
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
  // TOOLTIP TIMEOUTS (Mobile friendly)
  // =======================================================
  function initializeSidebarNavTooltipTimeout() {
    const navLinks = document.querySelectorAll("#mainNav .vlink");
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        const span = this.querySelector("span");
        if (span) {
          span.style.opacity = "1";
          setTimeout(() => {
            span.style.opacity = "";
          }, 1000);
        }
      });
    });
  }

  function initializeSkillTooltipTimeout() {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      document.querySelectorAll(".skill-item").forEach((skill) => {
        skill.addEventListener("click", function () {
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
    }
  }

  // =======================================================
  // DYNAMIC SKILLS RENDERING
  // =======================================================
  const skillsData = {
    programming: [
      {
        name: "JavaScript",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
        level: "Proficient",
        progress: 75,
      },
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
        name: "C#",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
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
        name: "Java",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg",
        level: "Intermediate",
        progress: 60,
      },
    ],
    frameworks: [
      {
        name: "Bootstrap",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
        level: "Proficient",
        progress: 70,
      },
      {
        name: "Vue.js",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vuejs/vuejs-original.svg",
        level: "Learning",
        progress: 35,
      },
      {
        name: "Angular",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/angular/angular-original.svg",
        level: "Advanced",
        progress: 70,
      },
      {
        name: "Laravel",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg",
        level: "Advanced",
        progress: 50,
      },
      {
        name: "Tailwind CSS",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg",
        level: "Advanced",
        progress: 50,
      },
      {
        name: ".NET",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dot-net/dot-net-original.svg",
        level: "Intermediate",
        progress: 60,
      },
      {
        name: "Git",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
        level: "Intermediate",
        progress: 60,
      },
    ],
    database: [
      {
        name: "MySQL",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
        level: "Intermediate",
        progress: 55,
      },
      {
        name: "Windows",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows11/windows11-original.svg",
        level: "Advanced",
        progress: 85,
      },
      {
        name: "Linux",
        icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg",
        level: "Basic",
        progress: 25,
      },
    ],
  };

  function createSkillItem(skill) {
    return `
      <div class="skill-item">
        <div class="skill-icon"><img src="${skill.icon}" alt="${skill.name}" /></div>
        <div class="skill-info">
          <span class="skill-name">${skill.name}</span>
          <div class="skill-level">
            <div class="skill-bar"><div class="skill-progress skill-progress-${skill.progress}"></div></div>
            <span class="skill-percentage">${skill.level}</span>
          </div>
        </div>
      </div>`;
  }

  function renderSkills(category, containerId) {
    const container = document.getElementById(containerId);
    if (container && skillsData[category]) {
      container.innerHTML = skillsData[category].map(createSkillItem).join("");
    }
  }

  // =======================================================
  // INITIALISATIE
  // =======================================================
  loadNavbar();
  renderSkills("programming", "skills-programming");
  renderSkills("frameworks", "skills-frameworks");
  renderSkills("database", "skills-database");
  calculateAge();
  initiateTypingEffect();
});
