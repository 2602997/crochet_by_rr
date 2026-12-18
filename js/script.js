// ===== crochet by RR - JavaScript =====
// Every part checks that its element exists first, so the script
// never breaks on pages that do not have the form or the button.

// ---------- 1. Current year in the footer ----------
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// ---------- 2. Back to top button ----------
const backToTop = document.getElementById("backToTop");

if (backToTop) {
  // Show the button after scrolling down 300px, hide it again at the top
  window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  });

  // Scroll smoothly to the top when clicked
  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ---------- 3. Contact form validation ----------
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const successAlert = document.getElementById("successAlert");

  // Show a red error message under a field
  function showError(input, message) {
    input.classList.add("is-invalid");
    document.getElementById(input.id + "Error").textContent = message;
  }

  // Remove the error from a field
  function clearError(input) {
    input.classList.remove("is-invalid");
    document.getElementById(input.id + "Error").textContent = "";
  }

  // Check if an email looks valid, e.g. name@example.com
  function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
  }

  // Run when the form is submitted
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();          // stop the page from reloading

    let isValid = true;              // becomes false if any check fails
    successAlert.classList.add("d-none");   // hide old success message

    // Name must not be empty
    if (nameInput.value.trim() === "") {
      showError(nameInput, "Please enter your name.");
      isValid = false;
    } else {
      clearError(nameInput);
    }

    // Email must be valid
    if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, "Please enter a valid email address.");
      isValid = false;
    } else {
      clearError(emailInput);
    }

    // Message must be at least 10 characters
    if (messageInput.value.trim().length < 10) {
      showError(messageInput, "Your message must be at least 10 characters.");
      isValid = false;
    } else {
      clearError(messageInput);
    }

    // If everything is fine, show the success alert and clear the form
    if (isValid) {
      successAlert.classList.remove("d-none");
      contactForm.reset();
    }
  });
}
