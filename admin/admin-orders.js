if (localStorage.getItem("adminLoggedIn") !== "true") {
    window.location.href = "admin-login.html";
}
document.getElementById("logoutBtn").addEventListener("click", function (e) {
    e.preventDefault();
    if (confirm("Logout?")) {
        localStorage.removeItem("adminLoggedIn");
        window.location.href = "admin-login.html";
    }
});
let orders = JSON.parse(localStorage.getItem("orders")) || [];
const ordersContainer = document.getElementById("ordersContainer");
const emptyOrders = document.getElementById("emptyOrders");
renderOrders();
function renderOrders() {
    ordersContainer.innerHTML = "";
    if (orders.length === 0) {
        ordersContainer.style.display = "none";
        emptyOrders.style.display = "block";
        return;
    }
    ordersContainer.style.display = "block";
    emptyOrders.style.display = "none";
    orders.forEach((order, index) => {
        let productsHTML = "";
        order.items.forEach(item => {
            productsHTML += `
    <div class="product-row">
        <div>
            <strong>${item.name}</strong> × ${item.quantity}
            ${
                item.customization
                ? `<p class="customization-text">
                        <strong>Customization:</strong>
                        ${item.customization}
                   </p>`
                : ""
            }
        </div>
        <span>₹${item.price * item.quantity}</span>
    </div>
`;
        });
        ordersContainer.innerHTML += `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <div class="order-id">${order.id}</div>
                    <div class="order-date">${order.date}</div>
                </div>
            </div>
            <div class="customer-details">
                <div class="detail-box">
                    <h4>Customer</h4>
                    <p>${order.customer.name}</p>
                </div>
                <div class="detail-box">
                    <h4>Phone</h4>
                    <p>${order.customer.phone}</p>
                </div>
                <div class="detail-box">
                    <h4>Email</h4>
                    <p>${order.customer.email}</p>
                </div>
                <div class="detail-box">
                    <h4>Address</h4>
                    <p>
                        ${order.customer.address}<br>
                        ${order.customer.city},
                        ${order.customer.state}<br>
                        ${order.customer.pincode}
                    </p>
                </div>
                <div class="detail-box">
                    <h4>Payment</h4>
                    <p>${order.payment}</p>
                </div>
            </div>
            <div class="products-list">
                ${productsHTML}
            </div>
            <div class="order-footer">
                <div class="total-price">
                    ₹${order.total}
                </div>
                <select
                    class="status-select"
                    onchange="changeStatus(${index}, this.value)">
                    <option value="Pending"
                    ${order.status==="Pending"?"selected":""}>
                    Pending
                    </option>
                    <option value="Accepted"
                    ${order.status==="Accepted"?"selected":""}>
                    Accepted
                    </option>
                    <option value="Shipped"
                    ${order.status==="Shipped"?"selected":""}>
                    Shipped
                    </option>
                    <option value="Delivered"
                    ${order.status==="Delivered"?"selected":""}>
                    Delivered
                    </option>
                    <option value="Cancelled"
                    ${order.status==="Cancelled"?"selected":""}>
                    Cancelled
                    </option>
                </select>
                <button
                    class="delete-btn"
                    onclick="deleteOrder(${index})">
                    Delete
                </button>
            </div>
        </div>
        `;
    });
}
function changeStatus(index, status) {
    orders[index].status = status;
    localStorage.setItem("orders", JSON.stringify(orders));
    showToast("Order updated!");
}
function deleteOrder(index) {
    if (!confirm("Delete this order?")) return;
    orders.splice(index, 1);
    localStorage.setItem("orders", JSON.stringify(orders));
    renderOrders();
    showToast("Order deleted!");
}
