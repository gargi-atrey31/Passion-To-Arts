document.getElementById("productsCount").textContent = getProductsCount();
document.getElementById("ordersCount").textContent = getOrdersCount();
document.getElementById("pendingOrders").textContent = getPendingOrdersCount();
document.getElementById("revenue").textContent = "₹" + getRevenue().toLocaleString("en-IN");

const orders = getOrders();
const tbody = document.getElementById("recentOrdersBody");
const emptyState = document.getElementById("noOrders");
tbody.innerHTML = "";

if (!orders.length) {
    emptyState.style.display = "block";
} else {
    emptyState.style.display = "none";
    orders.slice(0, 5).forEach(order => {
        const status = order.status || "Pending";
        const statusClass = ({
            "Pending": "pending",
            "Payment Verification Pending": "pending",
            "Payment Received": "accepted",
            "Accepted": "accepted",
            "Shipped": "shipped",
            "Delivered": "delivered",
            "Cancelled": "cancelled"
        })[status] || "pending";

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${escapeHTML(order.id)}</td>
            <td>${escapeHTML(order.customer?.name || "-")}</td>
            <td>${escapeHTML(order.date || "-")}</td>
            <td>₹${Number(order.total || 0).toLocaleString("en-IN")}</td>
            <td><span class="status ${statusClass}">${escapeHTML(status)}</span></td>
        `;
        tbody.appendChild(row);
    });
}
