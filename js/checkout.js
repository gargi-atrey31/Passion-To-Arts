const savedUser = JSON.parse(localStorage.getItem("userDetails"));
if (savedUser) {
    document.getElementById("name").value = savedUser.fullName || "";
    document.getElementById("phone").value = savedUser.phone || "";
    document.getElementById("email").value = savedUser.email || "";
    document.getElementById("address").value = savedUser.address || "";
    document.getElementById("city").value = savedUser.city || "";
    document.getElementById("state").value = savedUser.state || "";
    document.getElementById("pincode").value = savedUser.pincode || "";
}
const cart = JSON.parse(localStorage.getItem("cart")) || [];
const checkoutItems = document.getElementById("checkoutItems");
const subtotal = document.getElementById("subtotal");
const shipping = document.getElementById("shipping");
const total = document.getElementById("total");
const placeOrder = document.getElementById("placeOrder");
let subtotalAmount = 0;
let shippingCost = 0;
checkoutItems.innerHTML = "";
if (cart.length === 0) {
    checkoutItems.innerHTML = `
        <p style="text-align:center;color:#888;">
            Your cart is empty.
        </p>
    `;
    placeOrder.disabled = true;
} else {
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotalAmount += itemTotal;
        checkoutItems.innerHTML += `
            <div class="checkout-item">
                <span>${item.name} × ${item.quantity}</span>
                <span>₹${itemTotal}</span>
            </div>
        `;
    });
}
shippingCost = subtotalAmount >= 500 ? 0 : 50;
subtotal.innerText = "₹" + subtotalAmount;
shipping.innerText = shippingCost === 0 ? "FREE" : "₹" + shippingCost;
total.innerText = "₹" + (subtotalAmount + shippingCost);
const paymentDone =
    document.getElementById("paymentDone");

const paymentAmount =
    document.getElementById("paymentAmount");

paymentAmount.innerText =
    "₹" + (subtotalAmount + shippingCost);
placeOrder.addEventListener("click", function () {
    if (cart.length === 0) {
        showToast("Your cart is empty.");
        return;
    }
    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const state = document.getElementById("state").value.trim();
    const pincode = document.getElementById("pincode").value.trim();
    if (name === "") {
        showToast("Please enter your name.");
        return;
    }
    if (!/^[0-9]{10}$/.test(phone)) {
        showToast("Enter a valid 10-digit phone number.");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast("Enter a valid email.");
        return;
    }
    if (address === "") {
        showToast("Please enter your address.");
        return;
    }
    if (city === "") {
        showToast("Please enter your city.");
        return;
    }
    if (state === "") {
        showToast("Please enter your state.");
        return;
    }
    if (!/^[0-9]{6}$/.test(pincode)) {
        showToast("Enter a valid 6-digit PIN code.");
        return;
    }
    const paymentMethod = "UPI";
    localStorage.setItem(
        "userDetails",
        JSON.stringify({
            fullName: name,
            phone,
            email,
            address,
            city,
            state,
            pincode
        })
    );
    if (!paymentDone.checked) {
    showToast("Please complete the payment first.");
    return;

}
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    const order = {
        id: "PTA-" + Math.floor(100000 + Math.random() * 900000),
        date: new Date().toLocaleString("en-IN"),
        customer: {
            name,
            phone,
            email,
            address,
            city,
            state,
            pincode
        },
        items: cart.map(item => ({
    id: item.id,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    image: item.image,
    images: item.images,
    category: item.category,
    customizable: item.customizable,
    customization: item.customization || item.customText || ""
})),
        subtotal: subtotalAmount,
        shipping: shippingCost,
        total: subtotalAmount + shippingCost,
        payment: paymentMethod,
        status: "Pending"
    };
    orders.unshift(order);
    localStorage.setItem("orders", JSON.stringify(orders));
    localStorage.setItem("lastOrder", JSON.stringify(order));
    localStorage.removeItem("cart");
    showToast("Order placed successfully!");
    setTimeout(() => {
        window.location.href = "order-success.html";
    }, 1000);
});
placeOrder.disabled = true;
paymentDone.addEventListener("change", function () {
    placeOrder.disabled = !this.checked;
});
