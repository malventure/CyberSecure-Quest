/**
 * Login and registration page behavior.
 * Connected to Laravel Authentication API.
 */
import { api } from "./api.js";
import { getState } from "./state.js";

const login = document.querySelector("#loginForm");
const signup = document.querySelector("#signupForm");
const message = document.querySelector("#authMessage");

function say(text, kind = "danger") {
  message.replaceChildren();

  const alert = document.createElement("div");
  alert.className = `alert alert-${kind} py-2 mb-0`;
  alert.setAttribute("role", "alert");
  alert.textContent = text;

  message.appendChild(alert);
}

function valid(form) {
  form.classList.add("was-validated");
  return form.checkValidity();
}

// LOGIN
login.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!valid(login)) return;

  const btn = login.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = "Authenticating...";

  try {
    await api.login({
      email: login.loginEmail.value.trim(),
      password: login.loginPassword.value
    });

        const progress = await api.getProgress();

    location.href = progress.onboarding_complete
      ? "dashboard.html"
      : "onboarding.html";

  } catch (err) {
    say(err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span class="button-label">Access your quest</span>';
  }
});

// SIGNUP
signup.addEventListener("submit", async (e) => {
  e.preventDefault();

  const password = signup.signupPassword.value;
  const confirmation = signup.confirmPassword.value;

  signup.confirmPassword.setCustomValidity(
    password === confirmation ? "" : "Passwords do not match."
  );

  if (!valid(signup)) {
    signup.confirmPassword.reportValidity();
    return;
  }

  const btn = signup.querySelector('button[type="submit"]');

  btn.disabled = true;
  btn.textContent = "Creating account...";

  try {
    await api.signup({
      name: signup.signupName.value.trim(),
      email: signup.signupEmail.value.trim(),
      password
    });

    location.href = "onboarding.html";

  } catch (err) {
    say(err.message);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<span class="button-label">Create my account</span>';
  }
});

// PASSWORD CONFIRMATION
signup.confirmPassword.addEventListener("input", () => {
  signup.confirmPassword.setCustomValidity(
    signup.signupPassword.value === signup.confirmPassword.value
      ? ""
      : "Passwords do not match."
  );
});
