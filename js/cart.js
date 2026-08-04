let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItems = document.getElementById("cartItems");
const emptyCart = document.getElementById("emptyCart");
const cartSummary = document.getElementById("cartSummary");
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
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
        cartItems.innerHTML += `
        <div class="cart-card">
            <div class="cart-image">
                <img src="${item.images ? item.images[0] : item.image}">
            </div>
            <div class="cart-details">
                <h2>${item.name}</h2>
            <p class="cart-price">
                ₹${item.price * item.quantity}
            </p>
            <p class="each-price">
                ₹${item.price} each
            </p>
                <div class="quantity">
                    <button class="minus" data-id="${item.id}">−</button>
                    <span>${item.quantity}</span>
                    <button class="plus" data-id="${item.id}">+</button>
                </div>
            </div>
            <div class="remove">
                <button class="remove-btn" data-id="${item.id}">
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
document.addEventListener("click", function(e){
    if(e.target.classList.contains("plus")){
        const id = Number(e.target.dataset.id);
        cart.forEach(item=>{
            if(item.id===id){
                item.quantity++;
            }
        });
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
});
document.addEventListener("click", function(e){
    if(e.target.classList.contains("minus")){
        const id = Number(e.target.dataset.id);
        cart.forEach(item=>{
            if(item.id===id){
                if(item.quantity > 1){
                    item.quantity--;
                }
            }
        });
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
});
document.addEventListener("click", function(e){
    if(e.target.closest(".remove-btn")){
        const id = Number(e.target.closest(".remove-btn").dataset.id);
        cart = cart.filter(item => item.id !== id);
        localStorage.setItem("cart", JSON.stringify(cart));
        displayCart();
    }
});
const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
        window.location.href = "checkout.html";
    });
}