const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

const ADMIN_EMAIL = "admin@passiontoarts.com";
const ADMIN_PASSWORD = "admin123";

togglePassword.addEventListener("click", () => {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");
    }
    else {
        passwordInput.type = "password";
        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");
    }
});
loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    if (email === "") {
        alert("Please enter email.");
        emailInput.focus();
        return;
    }
    if (password === "") {
        alert("Please enter password.");
        passwordInput.focus();
        return;
    }
    if (
        email !== ADMIN_EMAIL ||
        password !== ADMIN_PASSWORD
    ) {
        alert("Invalid email or password.");
        return;
    }
    localStorage.setItem("adminLoggedIn", "true");
    window.location.href = "admin-dashboard.html";
});
if (localStorage.getItem("adminLoggedIn") === "true") {
    window.location.href = "admin-dashboard.html";
}