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
        formStatus.style.color = "#2c5e3b";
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