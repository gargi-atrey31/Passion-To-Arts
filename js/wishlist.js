const productList = getProducts();
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
const wishlistContainer = document.getElementById("wishlistItems");
const emptyWishlist = document.getElementById("emptyWishlist");
function displayWishlist() {
    wishlistContainer.innerHTML = "";
    if (wishlist.length === 0) {
        emptyWishlist.style.display = "block";
        wishlistContainer.style.display = "none";
        return;
    }
    emptyWishlist.style.display = "none";
    wishlistContainer.style.display = "flex";
    wishlist.forEach(item => {
        const id = item.id ?? item;
        const product = productList.find(p => Number(p.id) === Number(id));
        if (!product) return;
        wishlistContainer.innerHTML += `
        <div class="wishlist-card">
            <div class="wishlist-left">
                <img src="${product.images[0]}" alt="${product.name}">
                <div class="wishlist-info">
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <div class="wishlist-price">
                        ₹${product.price}
                    </div>
                </div>
            </div>
            <div class="wishlist-actions">
                <button class="move-btn" data-id="${product.id}">
                    Add to Cart
                </button>
                <button class="remove-btn" data-id="${product.id}">
                    Remove
                </button>
            </div>
        </div>
        `;
    });
}
displayWishlist();
document.addEventListener("click", function(e){
    if(e.target.classList.contains("move-btn")){
        const id = Number(e.target.dataset.id);
        const product = productList.find(p => Number(p.id) === id);
        if(!product) return;
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const existing = cart.find(item => Number(item.id) === id);
        if(existing){
            existing.quantity += 1;
        }else{
            cart.push({
                ...product,
                quantity: 1
            });
        }
        localStorage.setItem("cart", JSON.stringify(cart));
        wishlist = wishlist.filter(item => {
            const itemId = item.id ?? item;
            return Number(itemId) !== id;
        });
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        displayWishlist();
        showToast("Product moved to cart!");
    }
    if(e.target.classList.contains("remove-btn")){
        const id = Number(e.target.dataset.id);
        wishlist = wishlist.filter(item => {
            const itemId = item.id ?? item;
            return Number(itemId) !== id;
        });
        localStorage.setItem("wishlist", JSON.stringify(wishlist));
        displayWishlist();
        showToast("Removed from wishlist!");
    }
});