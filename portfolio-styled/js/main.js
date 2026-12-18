/* Main portfolio interactions: navigation, project filtering, and two JS labs. */
(function () {
  "use strict";

  const menuToggle = document.getElementById("menu-toggle");
  const siteNav = document.getElementById("site-nav");

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
      siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        siteNav.classList.remove("is-open");
      });
    });
  }

  // The project array powers the filters and the visible project count.
  const projects = Array.from(document.querySelectorAll(".project-card")).map(function (card) {
    return { element: card, category: card.dataset.category };
  });
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCount = document.getElementById("project-count");

  function renderProjects(projectList, activeFilter) {
    let visibleCount = 0;
    projectList.forEach(function (project) {
      const shouldShow = activeFilter === "all" || project.category === activeFilter;
      project.element.hidden = !shouldShow;
      if (shouldShow) visibleCount += 1;
    });
    if (projectCount) {
      projectCount.textContent = "SHOWING " + String(visibleCount).padStart(2, "0") + " PROJECT" + (visibleCount === 1 ? "" : "S");
    }
  }

  filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      filterButtons.forEach(function (item) {
        const selected = item === button;
        item.classList.toggle("is-active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      renderProjects(projects, button.dataset.filter || "all");
    });
  });

  // Lab 01: arrays, reading/updating elements, .length, and passing an array to a function.
  const skills = ["HTML", "CSS", "JavaScript"];
  const arrayDisplay = document.getElementById("array-display");
  const arrayLength = document.getElementById("array-length");
  const arrayStatus = document.getElementById("array-status");
  const addSkillButton = document.getElementById("add-skill");
  const updateSkillButton = document.getElementById("update-skill");
  const extraSkills = ["SVG", "Responsive design", "GitHub"];
  let nextSkillIndex = 0;

  function showSkills(skillArray) {
    if (!arrayDisplay || !arrayLength) return;
    arrayDisplay.replaceChildren();
    skillArray.forEach(function (skill, index) {
      const item = document.createElement("div");
      item.className = "array-item";
      const indexLabel = document.createElement("span");
      indexLabel.className = "array-index";
      indexLabel.textContent = "0" + index;
      const skillLabel = document.createElement("strong");
      skillLabel.textContent = skill;
      item.append(indexLabel, skillLabel);
      arrayDisplay.appendChild(item);
    });
    arrayLength.textContent = String(skillArray.length);
  }

  if (addSkillButton) {
    addSkillButton.addEventListener("click", function () {
      if (nextSkillIndex < extraSkills.length) {
        skills.push(extraSkills[nextSkillIndex]);
        nextSkillIndex += 1;
        if (arrayStatus) arrayStatus.textContent = "NEW ITEM ADDED TO THE ARRAY";
      } else {
        if (arrayStatus) arrayStatus.textContent = "ALL BONUS SKILLS ARE ALREADY ADDED";
      }
      showSkills(skills);
    });
  }

  if (updateSkillButton) {
    updateSkillButton.addEventListener("click", function () {
      if (skills.length > 0) {
        skills[0] = skills[0] === "HTML" ? "HTML5" : "HTML";
        if (arrayStatus) arrayStatus.textContent = "UPDATED skills[0]";
        showSkills(skills);
      }
    });
  }
  showSkills(skills);

  // Lab 02 is also available as its own project page.
  const promptOutput = document.getElementById("prompt-output");
  const generatePromptButton = document.getElementById("generate-prompt");
  const colors = ["electric aqua", "neon pink", "acid lime", "soft violet", "warm cream"];
  const moods = ["playful", "dreamy", "bold", "curious", "surreal"];
  const shapes = ["floating circles", "spiral lines", "oversized stars", "wavy grids", "geometric flowers"];

  function chooseRandom(items) {
    return items[Math.floor(Math.random() * items.length)];
  }

  function makePrompt() {
    return "A " + chooseRandom(moods) + " poster in " + chooseRandom(colors) + ", with " + chooseRandom(shapes) + ".";
  }

  if (generatePromptButton && promptOutput) {
    generatePromptButton.addEventListener("click", function () {
      promptOutput.textContent = makePrompt();
    });
  }

  // Subtle canvas star field. It pauses when the visitor prefers reduced motion.
  const canvas = document.getElementById("starfield");
  if (canvas && canvas.getContext) {
    const context = canvas.getContext("2d");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];
    let width = 0;
    let height = 0;

    function resizeCanvas() {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: Math.min(90, Math.floor(width / 14)) }, function () {
        return { x: Math.random() * width, y: Math.random() * height, radius: Math.random() * 1.2 + 0.25, phase: Math.random() * Math.PI * 2 };
      });
      drawStars(0);
    }

    function drawStars(time) {
      context.clearRect(0, 0, width, height);
      stars.forEach(function (star) {
        const alpha = reducedMotion ? 0.48 : 0.22 + (Math.sin(time * 0.0005 + star.phase) + 1) * 0.22;
        context.beginPath();
        context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        context.fillStyle = "rgba(255, 246, 231, " + alpha.toFixed(2) + ")";
        context.fill();
      });
      if (!reducedMotion) window.requestAnimationFrame(drawStars);
    }

    window.addEventListener("resize", resizeCanvas, { passive: true });
    resizeCanvas();
    if (!reducedMotion) window.requestAnimationFrame(drawStars);
  }

  // Scroll progress indicator gives long pages a subtle sense of direction.
  const progressBar = document.querySelector("#scroll-progress span");
  function updateScrollProgress() {
    if (!progressBar) return;
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = Math.min(100, Math.max(0, progress)) + "%";
  }
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Reveal sections as they enter view. With reduced motion, show everything immediately.
  const revealTargets = document.querySelectorAll(".section-kicker, .about-grid, .project-card, .js-lab-grid, .arcade-heading, .arcade-console, .arcade-foot-grid article, .arcade-code-note, .contact-content, .contact-orbit");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (revealTargets.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    document.body.classList.add("has-reveal");
    const revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach(function (target) {
      target.classList.add("reveal-ready");
      revealObserver.observe(target);
    });
  }

  const year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());

  // Personal details stay blank until the site owner adds them in js/config.js.
  const config = window.portfolioConfig || {};
  const contactConfig = document.getElementById("contact-config");
  const contactActions = document.getElementById("contact-actions");
  const emailLink = document.getElementById("email-link");
  const githubLink = document.getElementById("github-link");
  const ownerName = document.getElementById("owner-name");
  const safeEmail = typeof config.schoolEmail === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.schoolEmail);
  const safeGithub = typeof config.githubProfile === "string" && /^https:\/\/github\.com\/[A-Za-z0-9-]+\/?$/.test(config.githubProfile);
  if (safeEmail && emailLink) emailLink.href = "mailto:" + config.schoolEmail;
  if (safeGithub && githubLink) githubLink.href = config.githubProfile;
  if ((safeEmail || safeGithub) && contactActions) {
    contactActions.hidden = false;
    if (contactConfig) contactConfig.hidden = true;
    if (!safeEmail && emailLink) emailLink.hidden = true;
    if (!safeGithub && githubLink) githubLink.hidden = true;
  }
  if (typeof config.displayName === "string" && config.displayName.trim()) {
    if (ownerName) {
      ownerName.textContent = " / " + config.displayName.trim();
      ownerName.hidden = false;
    }
    document.title = config.displayName.trim() + " — Web Design Portfolio";
  }
})();
