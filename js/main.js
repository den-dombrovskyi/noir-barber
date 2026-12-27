const contactForm = document.querySelector("#contact-form");
const contactStatus = document.querySelector("#contact-status");

const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const messageInput = document.querySelector("#contact-message");

// Email validation
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

// Form submission
contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const message = messageInput.value.trim();

  // Reset previous errors
  contactStatus.textContent = "";
  contactStatus.style.color = "var(--color-gold)";

  nameInput.style.borderColor = "";
  emailInput.style.borderColor = "";
  messageInput.style.borderColor = "";

  // Name validation
  if (name.length < 2) {
    contactStatus.textContent = "Please enter your full name.";
    nameInput.style.borderColor = "#e05252";
    nameInput.focus();
    return;
  }

  // Email validation
  if (!isValidEmail(email)) {
    contactStatus.textContent = "Please enter a valid email address.";
    emailInput.style.borderColor = "#e05252";
    emailInput.focus();
    return;
  }

  // Message validation
  if (message.length < 10) {
    contactStatus.textContent = "Message must contain at least 10 characters.";
    messageInput.style.borderColor = "#e05252";
    messageInput.focus();
    return;
  }

  // Demo success
  contactStatus.textContent =
    "Thank you! Your message has been successfully validated.";

  contactForm.reset();
});

document.querySelector("#current-year").textContent = new Date().getFullYear();
