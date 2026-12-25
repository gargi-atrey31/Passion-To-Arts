if (sessionStorage.getItem("adminDemoSession") !== "true") {
    window.location.href = "admin-login.html";
}

const logoutButton = document.getElementById("logoutBtn");
if (logoutButton) {
    logoutButton.addEventListener("click", function (e) {
        e.preventDefault();
        if (!confirm("Leave the admin demo?")) return;
        sessionStorage.removeItem("adminDemoSession");
        window.location.href = "admin-login.html";
    });
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, character => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[character]);
}

let orders = JSON.parse(localStorage.getItem("orders")) || [];
const ordersContainer = document.getElementById("ordersContainer");
const emptyOrders = document.getElementById("emptyOrders");
renderOrders();

function renderOrders() {
    ordersContainer.innerHTML = "";
    if (!orders.length) {
        ordersContainer.style.display = "none";
        emptyOrders.style.display = "block";
        return;
    }

    ordersContainer.style.display = "block";
    emptyOrders.style.display = "none";

    orders.forEach((order, index) => {
        const customer = order.customer || {};
        const items = Array.isArray(order.items) ? order.items : [];
        const productsHTML = items.map(item => `
            <div class="product-row">
                <div>
                    <strong>${escapeHTML(item.name)}</strong> × ${Number(item.quantity) || 0}
                    ${item.customization ? `<p class="customization-text"><strong>Customization:</strong> ${escapeHTML(item.customization)}</p>` : ""}
                </div>
                <span>₹${(Number(item.price) || 0) * (Number(item.quantity) || 0)}</span>
            </div>
        `).join("");

        const status = order.status || "Pending";
        const statusOptions = ["Pending", "Payment Verification Pending", "Payment Received", "Accepted", "Shipped", "Delivered", "Cancelled"];
        const optionsHTML = statusOptions.map(option =>
            `<option value="${option}" ${status === option ? "selected" : ""}>${option}</option>`
        ).join("");

        ordersContainer.insertAdjacentHTML("beforeend", `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <div class="order-id">${escapeHTML(order.id)}</div>
                        <div class="order-date">${escapeHTML(order.date)}</div>
                    </div>
                </div>
                <div class="customer-details">
                    <div class="detail-box"><h4>Customer</h4><p>${escapeHTML(customer.name || "-")}</p></div>
                    <div class="detail-box"><h4>Phone</h4><p>${escapeHTML(customer.phone || "-")}</p></div>
                    <div class="detail-box"><h4>Email</h4><p>${escapeHTML(customer.email || "-")}</p></div>
                    <div class="detail-box"><h4>Address</h4><p>${escapeHTML(customer.address || "-")}<br>${escapeHTML(customer.city || "-")}, ${escapeHTML(customer.state || "-")}<br>${escapeHTML(customer.pincode || "-")}</p></div>
                    <div class="detail-box"><h4>Payment</h4><p>${escapeHTML(order.payment || "-")}</p></div>
                    <div class="detail-box"><h4>Payment status</h4><p>${escapeHTML(order.paymentStatus || "Not verified in demo")}</p></div>
                </div>
                <div class="products-list">${productsHTML}</div>
                <div class="order-footer">
                    <div class="total-price">₹${Number(order.total || 0).toLocaleString("en-IN")}</div>
                    <select class="status-select" aria-label="Order status" onchange="changeStatus(${index}, this.value)">
                        ${optionsHTML}
                    </select>
                    <button class="delete-btn" onclick="deleteOrder(${index})">Delete</button>
                </div>
            </div>
        `);
    });
}

function changeStatus(index, status) {
    if (!orders[index]) return;
    orders[index].status = status;
    if (status === "Payment Received") {
        orders[index].paymentStatus = "Manually marked received — not independently verified";
    }
    localStorage.setItem("orders", JSON.stringify(orders));
    showToast("Demo order updated on this browser.");
}

function deleteOrder(index) {
    if (!confirm("Delete this locally stored demo order?")) return;
    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
    showToast("Local demo order deleted.");
}
