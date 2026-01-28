document.addEventListener("DOMContentLoaded", function () {
  // =======================================================
  // 1. NAVBAR LOADER (MODULAIR SYSTEEM)
  // =======================================================
  function loadNavbar() {
    const placeholder = document.getElementById("nav-placeholder");

    // Als de placeholder NIET bestaat op deze pagina, stop dan hier.
    if (!placeholder) {
      return Promise.resolve(); // Zorgt dat de .then() verderop in je code nog werkt
    }

    return fetch("/navbar.html")
      .then((response) => {
        if (!response.ok) throw new Error("Navbar not found");
        return response.text();
      })
      .then((data) => {
        placeholder.innerHTML = data;

        // Re-initialiseer navigatie functies
        initializeMobileNavigation();
        initializeSmoothScroll();
        initializeSidebarNavTooltipTimeout();
      })
      .catch((error) => console.error("Error loading navbar:", error));
  }

  // =======================================================
  // 2. HERO & PERSONAL INFO FUNCTIES
  // =======================================================
  const textToType = `Hello, I'm Jitske Lenaerts`;
  const typingSpeed = 130;
  let isTyping = false;

  function initiateTypingEffect() {
    const typingElement = document.getElementById("typing-effect");
    if (!typingElement || isTyping) return;
    isTyping = true;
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
    if (ageElement) ageElement.textContent = age;
  }

  // =======================================================
  // 3. NAVIGATION HANDLERS (WORDEN AANGEROEPEN NA LOAD)
  // =======================================================
  function initializeMobileNavigation() {
    const offcanvasElement = document.getElementById("offcanvasNavbar");
    if (offcanvasElement && window.bootstrap) {
      const offcanvas = new bootstrap.Offcanvas(offcanvasElement);
      const navLinks = offcanvasElement.querySelectorAll(".nav-link");
      navLinks.forEach((link) => {
        link.addEventListener("click", () => {
          setTimeout(() => offcanvas.hide(), 100);
        });
      });
    }
  }

  function initializeSmoothScroll() {
    document
      .querySelectorAll('a[href^="#"], a[href^="/index.html#"]')
      .forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          const href = this.getAttribute("href");
          if (href.includes("#")) {
            const targetId = href.split("#")[1];
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
              e.preventDefault();
              targetElement.scrollIntoView({ behavior: "smooth" });
            }
          }
        });
      });
  }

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

  // =======================================================
  // 4. SKILLS DATA & RENDERING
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

  function initializeSkillTooltipTimeout() {
    if ("ontouchstart" in window || navigator.maxTouchPoints > 0) {
      document.querySelectorAll(".skill-item").forEach((skill) => {
        skill.addEventListener("click", function () {
          const name = this.querySelector(".skill-name");
          if (name) {
            name.style.opacity = "1";
            setTimeout(() => {
              name.style.opacity = "";
            }, 1000);
          }
        });
      });
    }
  }

  // =======================================================
  // 5. INITIALISATIE VOLGORDE
  // =======================================================
  loadNavbar().then(() => {
    // Start hero animaties en berekeningen
    initiateTypingEffect();
    calculateAge();

    // Render skills
    renderSkills("programming", "skills-programming");
    renderSkills("frameworks", "skills-frameworks");
    renderSkills("database", "skills-database");
    initializeSkillTooltipTimeout();
  });
});
