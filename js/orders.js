const orders =
    JSON.parse(localStorage.getItem("orders")) || [];
const ordersContainer =
    document.getElementById("ordersContainer");
const emptyOrders =
    document.getElementById("emptyOrders");
if (orders.length === 0) {
    emptyOrders.style.display = "block";
    ordersContainer.style.display = "none";
}
else {
    emptyOrders.style.display = "none";
    ordersContainer.style.display = "block";
    orders.forEach(order => {
        let itemsHTML = "";
        order.items.forEach(item => {
            const image =
                item.images ? item.images[0] : item.image;
            itemsHTML += `
                <div class="order-item">
                    <img src="${image}" alt="${item.name}">
                    <div class="order-item-info">
                        <h4>${item.name}</h4>
                        <p>
                            Quantity :
                            ${item.quantity}
                        </p>
                        <p>
                            ₹${item.price}
                            each
                        </p>
                    </div>
                </div>
            `;
        });
        ordersContainer.innerHTML += `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <h3>Order #${order.id}</h3>
                        <p>
                            ${order.date}
                        </p>
                    </div>
                    <span class="status">
                        ${order.status}
                    </span>
                </div>
                <div class="order-products">
                    ${itemsHTML}
                </div>
                <hr>
                <div class="order-footer">
                    <div>
                        <strong>
                            Payment :
                        </strong>
                        ${order.payment}
                    </div>
                    <div class="order-total">
                        ₹${order.total}
                    </div>
                </div>
            </div>
        `;
    });
}