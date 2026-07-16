/* =========================================================================
   app.js — behavior for the Bean & Bloom signup flow.
   HTML = structure, Tailwind = looks, this file = what happens on click/type.
   ========================================================================= */

const thumb        = document.getElementById("toggle-thumb");
const toggleBtns   = document.querySelectorAll(".toggle-btn");
const loginForm    = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const toast        = document.getElementById("toast");

/* ---------- Segmented toggle: Sign in <-> Join the club ---------- */
function setMode(mode) {
  const isRegister = mode === "register";
  thumb.style.transform = isRegister ? "translateX(100%)" : "translateX(0)";
  loginForm.classList.toggle("hidden", isRegister);
  registerForm.classList.toggle("hidden", !isRegister);
  toggleBtns.forEach((btn) => {
    const active = btn.dataset.mode === mode;
    btn.classList.toggle("text-ink", active);
    btn.classList.toggle("text-slate", !active);
  });
}
toggleBtns.forEach((btn) =>
  btn.addEventListener("click", () => setMode(btn.dataset.mode))
);

/* ---------- Show / hide password ---------- */
document.querySelectorAll("[data-toggle-pw]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.dataset.togglePw);
    const showing = input.type === "text";
    input.type = showing ? "password" : "text";
    btn.setAttribute("aria-label", showing ? "Show password" : "Hide password");
  });
});

/* ---------- Password strength meter ---------- */
const regPassword = document.getElementById("reg-password");
const strengthBars = document.querySelectorAll("#strength-bars span");
regPassword.addEventListener("input", () => {
  const v = regPassword.value;
  let score = 0;
  if (v.length >= 8) score++;
  if (/[A-Z]/.test(v) && /[a-z]/.test(v)) score++;
  if (/[0-9]|[^A-Za-z0-9]/.test(v)) score++;
  const colors = ["bg-danger", "bg-danger", "bg-brand", "bg-success"];
  strengthBars.forEach((bar, i) => {
    bar.className = "h-1 flex-1 rounded-full " + (i < score ? colors[score] : "bg-line");
  });
});

/* ---------- Validation helpers (reused across forms) ---------- */
function showError(input, message) {
  const err = input.closest("div").querySelector(".err") || input.parentElement.querySelector(".err");
  if (err) { err.textContent = message; err.classList.remove("hidden"); }
  input.classList.add("border-danger");
}
function clearError(input) {
  const err = input.closest("div").querySelector(".err") || input.parentElement.querySelector(".err");
  if (err) err.classList.add("hidden");
  input.classList.remove("border-danger");
}
const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

/* ---------- Success toast ---------- */
function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("translate-y-4", "opacity-0");
  setTimeout(() => toast.classList.add("translate-y-4", "opacity-0"), 2600);
}

/* ---------- Sign in submit ---------- */
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email");
  const pw    = document.getElementById("login-password");
  let ok = true;
  clearError(email); clearError(pw);
  if (!isEmail(email.value)) { showError(email, "Enter a valid email address."); ok = false; }
  if (pw.value.length < 1)   { showError(pw, "Enter your password."); ok = false; }
  if (ok) showToast("✓ Signed in — your usual, ready to order?");
});

/* ---------- Join the club submit ---------- */
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name  = document.getElementById("reg-name");
  const email = document.getElementById("reg-email");
  const pw    = document.getElementById("reg-password");
  const terms = document.getElementById("reg-terms");
  let ok = true;

  [name, email, pw].forEach(clearError);
  const termsErr = document.querySelector('[data-for="reg-terms"]');
  termsErr.classList.add("hidden");

  if (name.value.trim().length < 2) { showError(name, "Please enter your name."); ok = false; }
  if (!isEmail(email.value))        { showError(email, "Enter a valid email address."); ok = false; }
  if (pw.value.length < 8)          { showError(pw, "Use at least 8 characters."); ok = false; }
  if (!terms.checked) { termsErr.textContent = "Please accept the terms to claim your free drink."; termsErr.classList.remove("hidden"); ok = false; }

  if (ok) showToast("✓ Welcome to the club — free drink added! ☕");
});

// Start on the sign-in view.
setMode("login");
