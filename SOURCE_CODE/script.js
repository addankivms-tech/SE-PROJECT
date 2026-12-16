const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", function (event) {
  message.textContent = "";

  const fullName = document.getElementById("full_name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirm_password").value;

  if (!fullName || !email || !phone || !password || !confirmPassword) {
    event.preventDefault();
    message.textContent = "Please fill in all fields.";
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    event.preventDefault();
    message.textContent = "Please enter a valid email address.";
    return;
  }

  if (password.length < 8) {
    event.preventDefault();
    message.textContent = "Password must contain at least 8 characters.";
    return;
  }

  if (password !== confirmPassword) {
    event.preventDefault();
    message.textContent = "Passwords do not match.";
    return;
  }

  // The form is submitted to the Flask backend at /register.
  // Server-side validation and password hashing must also be performed there.
});
