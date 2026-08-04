const order = JSON.parse(localStorage.getItem("lastOrder"));
if (!order) {
    window.location.href = "index.html";
}
document.getElementById("orderId").innerText = order.id;
document.getElementById("orderDate").innerText = order.date;
document.getElementById("paymentMethod").innerText = order.payment;
document.getElementById("orderTotal").innerText = "₹" + order.total;
