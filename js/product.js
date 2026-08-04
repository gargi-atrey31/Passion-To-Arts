const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));
let productList =
    JSON.parse(localStorage.getItem("products")) || products;
const product =
    productList.find(p => Number(p.id) === productId);
if (!product) {
    document.body.innerHTML = "<h1 style='text-align:center;margin-top:100px;'>Product Not Found</h1>";
    throw new Error("Product not found");
}
document.title = product.name + " | Passion To Arts";
document.getElementById("productTitle").innerText = product.name;
document.getElementById("productPrice").innerText = "₹" + product.price;
document.getElementById("productDescription").innerText =
    product.description || "";
const detailsBox = document.getElementById("productDetails");
if (product.details) {
    detailsBox.innerHTML = "";
    product.details.forEach(detail => {
    const parts = detail.split(":");
    detailsBox.innerHTML += `
        <p>
            <strong>${parts[0]} :</strong>
            ${parts.slice(1).join(":").trim()}
        </p>
    `;
});
}
const badge = document.getElementById("customBadge");
const customization = document.getElementById("customizationSection");
if (product.customizable) {
    badge.style.display = "inline-block";
    customization.style.display = "block";
}
else {
    badge.style.display = "none";
    customization.style.display = "none";
}
const slidesContainer =
    document.getElementById("productSlides");
const dotsContainer =
    document.getElementById("productDots");
slidesContainer.innerHTML = "";
dotsContainer.innerHTML = "";
let imageList = product.images || [product.image];
imageList.forEach((img, index) => {
    slidesContainer.innerHTML += `
        <img src="${img}"
        class="${index===0?"active":""}">
    `;
    dotsContainer.innerHTML += `
        <span class="${index===0?"active":""}"></span>
    `;
});
const slides =
    slidesContainer.querySelectorAll("img");
const dots =
    dotsContainer.querySelectorAll("span");
let current = 0;
function showSlide(i){
    slides.forEach(s =>
        s.classList.remove("active"));
    dots.forEach(d =>
        d.classList.remove("active"));
    slides[i].classList.add("active");
    dots[i].classList.add("active");
}
showSlide(0);
dots.forEach((dot,index)=>{
    dot.addEventListener("click",()=>{
        current=index;
        showSlide(current);
    });
});
let autoSlide = setInterval(nextSlide, 3000);
const slider = document.querySelector(".product-slider");
slider.addEventListener("mouseenter", () => {
    clearInterval(autoSlide);
});
slider.addEventListener("mouseleave", () => {
    autoSlide = setInterval(nextSlide, 3000);
});
function nextSlide() {
    current++;
    if (current >= slides.length) {
        current = 0;
    }
    showSlide(current);
}