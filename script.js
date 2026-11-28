// Web3Forms Quote Submission
const quoteForm = document.getElementById("quoteForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

if (quoteForm) {
  quoteForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    formStatus.textContent = "";

    const formData = new FormData(quoteForm);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });
      const result = await response.json();

      if (result.success) {
        formStatus.style.color = "#0d2415";
        formStatus.textContent = "Thanks! Your quote request has been sent. We'll reach out shortly.";
        quoteForm.reset();
      } else {
        formStatus.style.color = "#b91c1c";
        formStatus.textContent = "Something went wrong. Please try again or call us directly.";
      }
    } catch (error) {
      formStatus.style.color = "#b91c1c";
      formStatus.textContent = "Network error. Please check your connection and try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Quote Request";
    }
  });
}

// Mobile Navigation Toggle
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", isOpen);
  });

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// Before & After Project Carousel
const projectsData = [
  {
    type: "Kitchen Remodel & Renovation",
    beforeImg: "images/kitchen_before.webp",
    beforeAlt: "Kitchen with dated pink countertops and cabinets before remodel",
    afterImg: "images/kitchen_after.jpg",
    afterAlt: "Remodeled kitchen with oak cabinetry, white quartz countertops, and backsplash"
  },
  {
    type: "Bathroom & Shower Demolition",
    beforeImg: "images/bathroom_before.jpg",
    beforeAlt: "Existing tiled walk-in shower and bathroom prior to demolition",
    afterImg: "images/shower_after1.jpg",
    afterAlt: "Bathroom gutted down to wood framing and concrete subfloor after demolition"
  },
  {
    type: "Custom Timber Deck Stairs",
    beforeImg: "images/steps_before.jpg",
    beforeAlt: "Sloped yard staked out prior to building deck stairs",
    afterImg: "images/steps_after1.jpg",
    afterAlt: "Completed stained wood deck staircase with handrails"
  },
  {
    type: "Screened Camp Cabin Build",
    beforeImg: "images/camp_building_before.jpg",
    beforeAlt: "Framed timber camp structure in the woods during construction",
    afterImg: "images/camp_building_after.jpg",
    afterAlt: "Completed screened-in woodland cabin with entry steps"
  }
];

let currentProjectIndex = 0;

const projectCounter = document.getElementById("projectCounter");
const projectTypeTitle = document.getElementById("projectTypeTitle");
const projectBeforeImg = document.getElementById("projectBeforeImg");
const projectAfterImg = document.getElementById("projectAfterImg");
const prevProjectBtn = document.getElementById("prevProjectBtn");
const nextProjectBtn = document.getElementById("nextProjectBtn");
const carouselDots = document.querySelectorAll("#carouselDots .dot");

function renderProject(index) {
  const project = projectsData[index];
  if (!project || !projectTypeTitle) return;

  projectCounter.textContent = `Project ${index + 1} of ${projectsData.length}`;
  projectTypeTitle.textContent = project.type;
  projectBeforeImg.src = project.beforeImg;
  projectBeforeImg.alt = project.beforeAlt;
  projectAfterImg.src = project.afterImg;
  projectAfterImg.alt = project.afterAlt;

  carouselDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);
  });
}

if (prevProjectBtn && nextProjectBtn) {
  prevProjectBtn.addEventListener("click", () => {
    currentProjectIndex = (currentProjectIndex - 1 + projectsData.length) % projectsData.length;
    renderProject(currentProjectIndex);
  });

  nextProjectBtn.addEventListener("click", () => {
    currentProjectIndex = (currentProjectIndex + 1) % projectsData.length;
    renderProject(currentProjectIndex);
  });

  carouselDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      currentProjectIndex = Number(dot.dataset.index);
      renderProject(currentProjectIndex);
    });
  });
}