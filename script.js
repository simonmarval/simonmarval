const PROJECTS_DATA = [
  {
    id: 1,
    title: "Vertical Music Video ",
    description: "Shot on a camera and edited with Adobe Premiere Pro and color grading for a vertical music video.",
    image: "images/verticalmusicvideo.jpg",
    alt: "Screenshot of a vertical music video showing a person performing their song.",
    tags: ["Responsive", "JavaScript"],
    demoLink: "#contact"
  },
  {
    id: 2,
    title: "Full Length Music Video",
    description: "Full length Music Video shot on a camera and edited with Adobe Premiere Pro with color grading.",
    image: "images/fullmusicvideo.jpg",
    alt: "Screenshot of a full length music video in the 16:9 aspect ratio.",
    tags: ["JavaScript"],
    demoLink: "#contact"
  },
  {
    id: 3,
    title: "Music Mixing & Mastering",
    description: "Balanced audio mixing and transformative mastering using Logic Pro.",
    image: "images/mixmaster.jpg",
    alt: "Picture of works of which audio mixing and mastering was done to.",
    tags: ["Responsive"],
    demoLink: "#contact"
  }
];

function setMenuState(isOpen, menuToggle, primaryNav) {
  primaryNav.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

function renderProjects(projects, activeFilter = "All") {
  const projectsGrid = document.getElementById("projectsGrid");
  if (!projectsGrid) return;

  // Demonstrate JSON serialization and parsing with project data
  const serialized = JSON.stringify(projects);
  const parsedProjects = JSON.parse(serialized);

  const filtered = activeFilter === "All"
    ? parsedProjects
    : parsedProjects.filter((item) => item.tags.includes(activeFilter));

  projectsGrid.innerHTML = "";

  filtered.forEach((project, index) => {
    const article = document.createElement("article");
    article.className = "project-card";

    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.alt;
    img.width = 600;
    img.height = 360;
    if (index > 0) {
      img.loading = "lazy";
    }

    const body = document.createElement("div");
    body.className = "project-card-body";

    const heading = document.createElement("h3");
    heading.textContent = project.title;

    const desc = document.createElement("p");
    desc.textContent = project.description;

    const tagsDiv = document.createElement("div");
    tagsDiv.className = "project-tags";
    project.tags.forEach((tagText) => {
      const badge = document.createElement("span");
      badge.className = "tag-badge";
      badge.textContent = tagText;
      tagsDiv.appendChild(badge);
    });

    const link = document.createElement("a");
    link.href = project.demoLink;
    link.className = "btn btn-secondary";
    link.textContent = `Inquire about ${project.title}`;

    body.append(heading, desc, tagsDiv, link);
    article.append(img, body);
    projectsGrid.appendChild(article);
  });
}

function showFieldError(inputEl, errorEl, message) {
  errorEl.textContent = message;
  inputEl.classList.add("field-invalid");
  inputEl.setAttribute("aria-invalid", "true");
}

function clearFieldError(inputEl, errorEl) {
  errorEl.textContent = "";
  inputEl.classList.remove("field-invalid");
  inputEl.removeAttribute("aria-invalid");
}

document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  const themeToggle = document.getElementById("themeToggle");
  const contactForm = document.getElementById("contactForm");
  const yearSpan = document.getElementById("currentYear");

  if (yearSpan) {
    yearSpan.textContent = String(new Date().getFullYear());
  }

  // Mobile dropdown navigation (click, touch, and Escape key)
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!expanded, menuToggle, primaryNav);
    });

    primaryNav.querySelectorAll("a").forEach((navLink) => {
      navLink.addEventListener("click", () => {
        if (window.innerWidth < 1024) {
          setMenuState(false, menuToggle, primaryNav);
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        setMenuState(false, menuToggle, primaryNav);
        menuToggle.focus();
      }
    });
  }

  // Light / Dark theme toggle
if (themeToggle) {
  const savedTheme = localStorage.getItem("portfolioTheme");
  if (savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    themeToggle.setAttribute("aria-pressed", "true");
    themeToggle.textContent = "Light Mode";
    themeToggle.setAttribute("aria-label", "Switch to light theme");
  }

  themeToggle.addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const nextTheme = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("portfolioTheme", nextTheme);
    themeToggle.setAttribute("aria-pressed", String(!isDark));
    themeToggle.textContent = isDark ? "Dark Mode" : "Light Mode";
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to dark theme" : "Switch to light theme"
    );
  });
}

  // Render initial projects and wire filter buttons
  renderProjects(PROJECTS_DATA, "All");

  const filterButtons = document.querySelectorAll(".filter-btn");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filterValue = btn.getAttribute("data-filter") || "All";
      renderProjects(PROJECTS_DATA, filterValue);
    });
  });

  // Client-side contact form validation (no network submission)
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("fullName");
      const emailInput = document.getElementById("emailAddress");
      const messageInput = document.getElementById("messageText");
      const confirmInput = document.getElementById("confirmSample");

      const nameError = document.getElementById("fullNameError");
      const emailError = document.getElementById("emailAddressError");
      const messageError = document.getElementById("messageTextError");
      const confirmError = document.getElementById("confirmSampleError");
      const statusBox = document.getElementById("formStatus");

      let isValid = true;
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
        showFieldError(nameInput, nameError, "Please enter your name (at least 2 characters).");
        isValid = false;
      } else {
        clearFieldError(nameInput, nameError);
      }

      if (!emailInput.value.trim() || !emailPattern.test(emailInput.value.trim())) {
        showFieldError(emailInput, emailError, "Please enter a valid email address.");
        isValid = false;
      } else {
        clearFieldError(emailInput, emailError);
      }

      if (!messageInput.value.trim() || messageInput.value.trim().length < 10) {
        showFieldError(messageInput, messageError, "Please enter a message of at least 10 characters.");
        isValid = false;
      } else {
        clearFieldError(messageInput, messageError);
      }

      if (!confirmInput.checked) {
        showFieldError(confirmInput, confirmError, "Please confirm that you understand " +
          "this is a local demo form.");
        isValid = false;
      } else {
        clearFieldError(confirmInput, confirmError);
      }

      if (!isValid) {
        statusBox.className = "form-status is-error";
        statusBox.textContent = "Please fix the highlighted fields before submitting.";
        return;
      }

      statusBox.className = "form-status is-success";
      statusBox.textContent =
        "Thank you! Your message passed the local validation (no data left your computer).";
      contactForm.reset();
    });
  }
});
