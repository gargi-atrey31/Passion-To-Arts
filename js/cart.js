let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartSummary = document.getElementById("cartSummary");

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function displayCart() {
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        emptyCart.style.display = "block";
        cartSummary.style.display = "none";
        return;
    }

    emptyCart.style.display = "none";
    cartSummary.style.display = "block";
    let subtotal = 0;

    cart.forEach((item, index) => {
        const itemTotal = Number(item.price) * Number(item.quantity);
        subtotal += itemTotal;
        const image = item.images?.[0] || item.image || "";
        const customization = item.customization || item.customText || "";

        cartItems.innerHTML += `
        <div class="cart-card">
            <div class="cart-image">
                <img src="${escapeHTML(image)}" alt="${escapeHTML(item.name)}">
            </div>
            <div class="cart-details">
                <h2>${escapeHTML(item.name)}</h2>
                <p class="cart-price">₹${itemTotal}</p>
                <p class="each-price">₹${escapeHTML(item.price)} each</p>
                ${customization ? `<p class="cart-customization"><strong>Customization:</strong> ${escapeHTML(customization)}</p>` : ""}
                <div class="quantity">
                    <button class="minus" data-index="${index}">−</button>
                    <span>${Number(item.quantity) || 1}</span>
                    <button class="plus" data-index="${index}">+</button>
                </div>
            </div>
            <div class="remove">
                <button class="remove-btn" data-index="${index}" aria-label="Remove ${escapeHTML(item.name)}">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </div>
        `;
    });

    const shipping = subtotal > 0 ? 50 : 0;
    const total = subtotal + shipping;
    document.getElementById("subtotal").innerText = "₹" + subtotal;
    document.getElementById("shipping").innerText = "₹" + shipping;
    document.getElementById("total").innerText = "₹" + total;
}

displayCart();

document.addEventListener("click", function(e) {
    const plusButton = e.target.closest(".plus");
    const minusButton = e.target.closest(".minus");
    const removeButton = e.target.closest(".remove-btn");

    if (plusButton) {
        const index = Number(plusButton.dataset.index);
        if (cart[index]) cart[index].quantity = (Number(cart[index].quantity) || 1) + 1;
    } else if (minusButton) {
        const index = Number(minusButton.dataset.index);
        if (cart[index] && Number(cart[index].quantity) > 1) cart[index].quantity--;
    } else if (removeButton) {
        const index = Number(removeButton.dataset.index);
        if (Number.isInteger(index) && index >= 0 && index < cart.length) cart.splice(index, 1);
    } else {
        return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
});

const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        if (cart.length === 0) return;
        window.location.href = "checkout.html";
    });
}
