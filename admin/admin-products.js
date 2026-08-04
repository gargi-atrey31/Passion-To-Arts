let productsData = getProducts();
const productsGrid =
    document.getElementById("productsGrid");
const emptyState =
    document.getElementById("emptyState");
let deleteProductId = null;
function renderProducts(){
    productsData = getProducts();
    productsGrid.innerHTML = "";
    if(productsData.length === 0){
        productsGrid.style.display = "none";
        emptyState.style.display = "block";
        return;
    }
    productsGrid.style.display = "grid";
    emptyState.style.display = "none";
    productsData.forEach(product=>{
        const card = document.createElement("div");
        card.className = "product-card";
        const image =
            product.images && product.images.length
            ? "../" + product.images[0]
            : "../images/no-image.png";
        card.innerHTML = `
        <img
            src="${image}"
            alt="${product.name}"
            class="product-image">
        <div class="product-content">
            <span class="product-category">
                ${product.category}
            </span>
            <h3 class="product-title">
                ${product.name}
            </h3>
            <div class="product-price">
                ₹${Number(product.price).toLocaleString("en-IN")}
            </div>
            <p class="product-description">
                ${product.description}
            </p>
            <div class="product-actions">
                <button
                    class="btn btn-edit"
                    data-id="${product.id}">
                    <i class="fa-solid fa-pen"></i>
                    Edit
                </button>
                <button
                    class="btn btn-delete"
                    data-id="${product.id}">
                    <i class="fa-solid fa-trash"></i>
                    Delete
                </button>
            </div>
        </div>
        `;
        productsGrid.appendChild(card);
    });
    attachButtons();
}
function attachButtons(){
    document
        .querySelectorAll(".btn-edit")
        .forEach(button=>{
            button.addEventListener("click",function(){
                const id = this.dataset.id;
                window.location.href =
                    "edit-product.html?id="+id;
            });
        });
    document
        .querySelectorAll(".btn-delete")
        .forEach(button=>{
            button.addEventListener("click",function(){
                deleteProductId = Number(this.dataset.id);
                document
                    .getElementById("deleteModal")
                    .classList
                    .add("active");
            });
        });
}
renderProducts();
const deleteModal =
    document.getElementById("deleteModal");
const confirmDelete =
    document.getElementById("confirmDelete");
const cancelDelete =
    document.getElementById("cancelDelete");
cancelDelete.addEventListener("click", function () {
    deleteModal.classList.remove("active");
    deleteProductId = null;
});
deleteModal.addEventListener("click", function (e) {
    if (e.target === deleteModal) {
        deleteModal.classList.remove("active");
        deleteProductId = null;
    }
});
confirmDelete.addEventListener("click", function () {
    if (deleteProductId === null) return;
    productsData = productsData.filter(product=>{
        return Number(product.id) !== deleteProductId;
    });
    saveProducts(productsData);
    deleteModal.classList.remove("active");
    deleteProductId = null;
    renderProducts();
    showToast("Product deleted successfully.");
});
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
        deleteModal.classList.remove("active");
        deleteProductId = null;
    }
});