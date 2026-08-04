const form =
    document.getElementById("addProductForm");
const productName =
    document.getElementById("productName");
const productCategory =
    document.getElementById("productCategory");
const productPrice =
    document.getElementById("productPrice");
const productDescription =
    document.getElementById("productDescription");
const productKeywords =
    document.getElementById("productKeywords");
const productCustomizable =
    document.getElementById("productCustomizable");
const imageContainer =
    document.getElementById("imageContainer");
const addImageBtn =
    document.getElementById("addImageBtn");
const detailsContainer =
    document.getElementById("detailsContainer");
const addDetailBtn =
    document.getElementById("addDetailBtn");
function createImageRow(value = "") {
    const row =
        document.createElement("div");
    row.className = "image-row";
    row.innerHTML = `
        <input
            type="text"
            class="image-input"
            placeholder="images/bookmarks/1.png"
            value="${value}">
        <button
            type="button"
            class="remove-image">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    imageContainer.appendChild(row);
}
createImageRow();
addImageBtn.addEventListener("click", function () {
    createImageRow();
});
imageContainer.addEventListener("click", function (e) {
    const button =
        e.target.closest(".remove-image");
    if (!button) return;
    if (
        imageContainer.querySelectorAll(".image-row").length === 1
    ) {
        return;
    }
    button.parentElement.remove();
});
function createDetailRow(value = "") {
    const row =
        document.createElement("div");
    row.className = "detail-row";
    row.innerHTML = `
        <input
            type="text"
            class="detail-input"
            value="${value}"
            placeholder="Enter product detail">
        <button
            type="button"
            class="remove-detail">
            <i class="fa-solid fa-trash"></i>
        </button>
    `;
    detailsContainer.appendChild(row);
}
createDetailRow();
addDetailBtn.addEventListener("click", function () {
    createDetailRow();
});
detailsContainer.addEventListener("click", function (e) {
    const button =
        e.target.closest(".remove-detail");
    if (!button) return;
    if (
        detailsContainer.querySelectorAll(".detail-row").length === 1
    ) {
        return;
    }
    button.parentElement.remove();
});
form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (
        productName.value.trim() === "" ||
        productCategory.value === "" ||
        productPrice.value === "" ||
        productDescription.value.trim() === ""
    ) {
        alert("Please fill all required fields.");
        return;
    }
    const imageInputs =
        document.querySelectorAll(".image-input");
    const images = [];
    imageInputs.forEach(input => {
        const value =
            input.value.trim();
        if (value !== "") {
            images.push(value);
        }
    });
    const detailInputs =
        document.querySelectorAll(".detail-input");
    const details = [];
    detailInputs.forEach(input => {
        const value =
            input.value.trim();
        if (value !== "") {
            details.push(value);
        }
    });
    const productsData =
        getProducts();
    const newId =
        productsData.length > 0
            ? Math.max(
                ...productsData.map(product =>
                    Number(product.id)
                )
            ) + 1
            : 1;
    const newProduct = {
        id: newId,
        name:
            productName.value.trim(),
        category: (() => {
    switch (productCategory.value) {
        case "Bookmarks":
            return "bookmarks";
        case "Name Art":
            return "name_art";
        case "Mandala Art":
            return "paintings";
        case "Accessories":
            return "accessories";
        default:
            return productCategory.value.toLowerCase();
    }
})(),
        price:
            Number(productPrice.value),
        description:
    productDescription.value.trim() ||
    "",
        keywords:
    productKeywords.value
        .trim()
        .toLowerCase(),
        customizable:
            productCustomizable.value === "true",
        images:
    images.length
        ? images
        : ["images/no-image.png"],
        details:
    details.length
        ? details
        : [],
        page:
            "product.html?id=" + newId
    };
    productsData.push(newProduct);
    saveProducts(productsData);
    showToast("Product added successfully.");
    setTimeout(function () {
        window.location.href =
            "admin-products.html";
    }, 1200);
});
form.addEventListener("reset", function () {
    setTimeout(function () {
        imageContainer.innerHTML = "";
        detailsContainer.innerHTML = "";
        createImageRow();
        createDetailRow();
    }, 0);
});