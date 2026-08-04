const currentPage = window.location.pathname.split("/").pop();
if (
    currentPage !== "admin-login.html" &&
    localStorage.getItem("adminLoggedIn") !== "true"
) {
    window.location.href = "admin-login.html";
}
const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", function (e) {
        e.preventDefault();
        const confirmLogout = confirm(
            "Are you sure you want to logout?"
        );
        if (!confirmLogout) return;
        localStorage.removeItem("adminLoggedIn");
        window.location.href = "admin-login.html";
    });
}
const sidebarLinks =
    document.querySelectorAll(".sidebar nav a");
sidebarLinks.forEach(link => {
    const href = link.getAttribute("href");
    if (href === currentPage) {
        link.classList.add("active");
    }
});
function showToast(message) {
    let toast = document.getElementById("adminToast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "adminToast";
        toast.style.position = "fixed";
        toast.style.right = "25px";
        toast.style.bottom = "25px";
        toast.style.background = "#4b3429";
        toast.style.color = "#fff";
        toast.style.padding = "14px 22px";
        toast.style.borderRadius = "12px";
        toast.style.fontSize = "15px";
        toast.style.fontWeight = "500";
        toast.style.boxShadow = "0 10px 30px rgba(0,0,0,.15)";
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
        toast.style.transition = ".3s";
        toast.style.zIndex = "99999";
        document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
    setTimeout(() => {
        toast.style.opacity = "0";
        toast.style.transform = "translateY(20px)";
    }, 2500);
}
function getProducts() {
    let productsData =
        JSON.parse(localStorage.getItem("products"));
    if (!productsData) {
        productsData = [...products];
        localStorage.setItem(
            "products",
            JSON.stringify(productsData)
        );
    }
    return productsData;
}
function saveProducts(productsData) {
    localStorage.setItem(
        "products",
        JSON.stringify(productsData)
    );
}
function getOrders() {
    return JSON.parse(
        localStorage.getItem("orders")
    ) || [];
}
function saveOrders(orders) {
    localStorage.setItem(
        "orders",
        JSON.stringify(orders)
    );
}
function getRevenue() {
    const orders = getOrders();
    let revenue = 0;
    orders.forEach(order => {
        if (order.status !== "Cancelled") {
            revenue += Number(order.total);
        }
    });
    return revenue;
}
function getPendingOrdersCount() {
    const orders = getOrders();
    return orders.filter(order =>
        order.status === "Pending"
    ).length;
}
function getProductsCount() {
    return getProducts().length;
}
function getOrdersCount() {
    return getOrders().length;
}