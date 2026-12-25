const currentPage = window.location.pathname.split("/").pop();
if (
    currentPage !== "admin-login.html" &&
    sessionStorage.getItem("adminDemoSession") !== "true"
) {
    window.location.href = "admin-login.html";
}

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        if (!confirm("Are you sure you want to leave the admin demo?")) return;
        sessionStorage.removeItem("adminDemoSession");
        window.location.href = "admin-login.html";
    });
}

const sidebarLinks = document.querySelectorAll(".sidebar nav a, .sidebar-menu a");
sidebarLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) link.classList.add("active");
});

function showToast(message) {
    let toast = document.getElementById("adminToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "adminToast";
        Object.assign(toast.style, {
            position: "fixed", right: "25px", bottom: "25px",
            background: "#4b3429", color: "#fff", padding: "14px 22px",
            borderRadius: "12px", fontSize: "15px", fontWeight: "500",
            boxShadow: "0 10px 30px rgba(0,0,0,.15)", zIndex: "99999"
        });
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.style.opacity = "1";
    setTimeout(() => { toast.style.opacity = "0"; }, 2500);
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

function getProducts() {
    let productsData = JSON.parse(localStorage.getItem("products"));
    if (!productsData) {
        productsData = [...products];
        localStorage.setItem("products", JSON.stringify(productsData));
    }
    return productsData;
}
function saveProducts(productsData) {
    localStorage.setItem("products", JSON.stringify(productsData));
}
function getOrders() {
    return JSON.parse(localStorage.getItem("orders")) || [];
}
function saveOrders(orders) {
    localStorage.setItem("orders", JSON.stringify(orders));
}
function getRevenue() {
    return getOrders().reduce((sum, order) =>
        order.status !== "Cancelled" ? sum + Number(order.total || 0) : sum, 0);
}
function getPendingOrdersCount() {
    return getOrders().filter(order =>
        ["Pending", "Payment Verification Pending"].includes(order.status)
    ).length;
}
function getProductsCount() { return getProducts().length; }
function getOrdersCount() { return getOrders().length; }
