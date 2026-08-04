const form = document.getElementById("editProductForm");

const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productDescription = document.getElementById("productDescription");
const productKeywords = document.getElementById("productKeywords");
const productCustomizable = document.getElementById("productCustomizable");

const imageContainer = document.getElementById("imageContainer");
const addImageBtn = document.getElementById("addImageBtn");

const detailsContainer = document.getElementById("detailsContainer");
const addDetailBtn = document.getElementById("addDetailBtn");

const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id"));

let productList = getProducts();

let currentProduct =
    productList.find(product => Number(product.id) === productId);

if (!currentProduct) {
    showToast("Product not found!");

    setTimeout(function () {
        window.location.href = "admin-products.html";
    }, 1200);
}

/* ---------------- IMAGE ROW ---------------- */

function createImageRow(value = "") {

    const row = document.createElement("div");

    row.className = "image-row";

    row.innerHTML = `
        <input
            type="text"
            class="image-input"
            value="${value}"
            placeholder="images/bookmarks/1.png">

        <button
            type="button"
            class="remove-image">

            <i class="fa-solid fa-trash"></i>

        </button>
    `;

    imageContainer.appendChild(row);

}

/* ---------------- DETAIL ROW ---------------- */

function createDetailRow(value = "") {

    const row = document.createElement("div");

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

/* ---------------- PREFILL ---------------- */

productName.value = currentProduct.name;

productCategory.value = currentProduct.category;

productPrice.value = currentProduct.price;

productDescription.value = currentProduct.description;

productKeywords.value = currentProduct.keywords || "";

productCustomizable.value =
    currentProduct.customizable ? "true" : "false";

imageContainer.innerHTML = "";

detailsContainer.innerHTML = "";

if (currentProduct.images && currentProduct.images.length > 0) {

    currentProduct.images.forEach(image => {

        createImageRow(image);

    });

} else {

    createImageRow();

}

if (currentProduct.details && currentProduct.details.length > 0) {

    currentProduct.details.forEach(detail => {

        createDetailRow(detail);

    });

} else {

    createDetailRow();

}

/* ---------------- ADD BUTTONS ---------------- */

addImageBtn.addEventListener("click", function () {

    createImageRow();

});

addDetailBtn.addEventListener("click", function () {

    createDetailRow();

});

/* ---------------- REMOVE IMAGE ---------------- */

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

/* ---------------- REMOVE DETAIL ---------------- */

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

/* ---------------- SAVE ---------------- */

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

    const images = [];

    document.querySelectorAll(".image-input")
        .forEach(input => {

            if (input.value.trim() !== "") {

                images.push(input.value.trim());

            }

        });

    const details = [];

    document.querySelectorAll(".detail-input")
        .forEach(input => {

            if (input.value.trim() !== "") {

                details.push(input.value.trim());

            }

        });

    currentProduct.name =
        productName.value.trim();

    currentProduct.category =
        productCategory.value;

    currentProduct.price =
        Number(productPrice.value);

    currentProduct.description =
        productDescription.value.trim();

    currentProduct.keywords =
        productKeywords.value.trim();

    currentProduct.customizable =
        productCustomizable.value === "true";

    currentProduct.images =
        images;

    currentProduct.details =
        details;

    currentProduct.page =
        "product.html?id=" + currentProduct.id;

    saveProducts(productList);

    showToast("Product updated successfully!");

    setTimeout(function () {

        window.location.href =
            "admin-products.html";

    }, 1200);

});