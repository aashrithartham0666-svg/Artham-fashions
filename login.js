const passwordInput = document.getElementById("passwordInput");
const togglePassword = document.getElementById("togglePassword");
const loginForm = document.getElementById("loginForm");
const loginToast = document.getElementById("loginToast");

togglePassword.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";
  togglePassword.textContent = isHidden ? "Hide" : "Show";
  togglePassword.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  if (!loginForm.checkValidity()) {
    loginForm.reportValidity();
    return;
  }

  const email = loginForm.elements.email.value.trim();
  const button = loginForm.querySelector(".login-button");
  button.disabled = true;
  button.innerHTML = `Signing in <span>•••</span>`;
  setTimeout(() => {
    sessionStorage.setItem("aureaCustomer", JSON.stringify({
      name: email.split("@")[0].replace(/[._-]+/g, " "),
      email
    }));
    window.location.replace("profile.html");
  }, 700);
});

document.getElementById("forgotLink").addEventListener("click", event => {
  event.preventDefault();
  loginToast.textContent = "Password reset link sent";
  loginToast.classList.add("show");
  setTimeout(() => {
    loginToast.classList.remove("show");
    loginToast.textContent = "Welcome back";
  }, 1800);
});
