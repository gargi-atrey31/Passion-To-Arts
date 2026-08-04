const minus = document.getElementById("minus");
const plus = document.getElementById("plus");
const qty = document.getElementById("qty");
let quantity = 1;
if (qty) {
    plus.addEventListener("click", () => {
        quantity++;
        qty.innerText = quantity;
    });
    minus.addEventListener("click", () => {
        if (quantity > 1) {
            quantity--;
            qty.innerText = quantity;
        }
    });
}
const addToCart = document.getElementById("addToCart");
if(addToCart){
    addToCart.addEventListener("click",()=>{
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        const params = new URLSearchParams(window.location.search);
        const productId = Number(params.get("id"));
        let productList =
            JSON.parse(localStorage.getItem("products")) || products;
        const product =
            productList.find(p => p.id === productId);
        if (!product) {
        showToast("Product not found!");
        return;
        }
        const customText = document.getElementById("customText")?.value.trim() || "";
        const existingProduct = cart.find(item => item.id === product.id);
        if(existingProduct){
        existingProduct.quantity += quantity;
        if(product.customizable){
            existingProduct.customization = customText;
            }
        }
        else{
            cart.push({
            ...product,
            quantity: quantity,
            customization: product.customizable ? customText : ""
            });
        }
        localStorage.setItem("cart",JSON.stringify(cart));
        showToast("Product added to cart!");
    });
}
const addToWishlist = document.getElementById("addToWishlist");
if(addToWishlist){
    addToWishlist.addEventListener("click",()=>{
        let wishlist =
            JSON.parse(localStorage.getItem("wishlist")) || [];
        const params = new URLSearchParams(window.location.search);
        const productId = Number(params.get("id"));
        let productList =
            JSON.parse(localStorage.getItem("products")) || products;
        const product =
    productList.find(
        p => Number(p.id) === Number(productId)
    );

console.log(product);
        if (!product) {
        showToast("Product not found!");
        return;
        }
        const exists =
            wishlist.find(item => item.id === product.id);
        if(exists){
            showToast("Product is already in wishlist!");
            return;
        }
        wishlist.push({
            ...product
        });
        localStorage.setItem(
            "wishlist",
            JSON.stringify(wishlist)
        );
        showToast("Product added to wishlist!");
    });
}