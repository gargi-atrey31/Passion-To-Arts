document.getElementById("productsCount").textContent = getProductsCount();
document.getElementById("ordersCount").textContent = getOrdersCount();
document.getElementById("pendingOrders").textContent = getPendingOrdersCount();
document.getElementById("revenue").textContent = "₹" + getRevenue().toLocaleString("en-IN");
const orders = getOrders();
const tbody = document.getElementById("recentOrdersBody");
const emptyState = document.getElementById("noOrders");
tbody.innerHTML = "";
if (orders.length === 0) {
    emptyState.style.display = "block";
}
else{
    emptyState.style.display = "none";
    const recentOrders = [...orders].reverse().slice(0, 5);
    recentOrders.forEach(order => {
        let statusClass = "";
        switch(order.status){
            case "Pending":
                statusClass = "pending";
                break;
            case "Accepted":
                statusClass = "accepted";
                break;
            case "Shipped":
                statusClass = "shipped";
                break;
            case "Delivered":
                statusClass = "delivered";
                break;
            case "Cancelled":
                statusClass = "cancelled";
                break;
            default:
                statusClass = "pending";
        }
        tbody.innerHTML += `
        <tr>
            <td>${order.id}</td>
            <td>${order.customer?.name || "-"}</td>
            <td>${order.date || "-"}</td>
            <td>₹${Number(order.total || 0).toLocaleString("en-IN")}</td>
            <td>
                <span class="status ${statusClass}">
                    ${order.status}
                </span>
            </td>
        </tr>
        `;
    });
}