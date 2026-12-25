const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");

// This is only a local demo gate, NOT real authentication.
// Never use it to protect customer data or a live store.
togglePassword.addEventListener("click", () => {
    const showPassword = passwordInput.type === "password";
    passwordInput.type = showPassword ? "text" : "password";
    togglePassword.classList.toggle("fa-eye", !showPassword);
    togglePassword.classList.toggle("fa-eye-slash", showPassword);
});

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!emailInput.value.trim() || !passwordInput.value) {
        alert("Please enter the demo email and password fields.");
        return;
    }

    // A tab-scoped marker reduces accidental access only.
    // It can still be bypassed by anyone with browser developer tools.
    sessionStorage.setItem("adminDemoSession", "true");
    window.location.href = "admin-dashboard.html";
});

if (sessionStorage.getItem("adminDemoSession") === "true") {
    window.location.href = "admin-dashboard.html";
}
