const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");
const noResults = document.getElementById("noResults");
let productList =
    JSON.parse(localStorage.getItem("products")) || products;
function displayProducts(list) {
    searchResults.innerHTML = "";
    if (list.length === 0) {
        searchResults.style.display = "none";
        noResults.style.display = "block";
        return;
    }
    noResults.style.display = "none";
    searchResults.style.display = "grid";
    list.forEach(product => {
        const image =
            product.images ? product.images[0] : product.image;
        searchResults.innerHTML += `
            <div class="search-card">
                <img
                    src="${image}"
                    alt="${product.name}">
                <div class="search-info">
                    <h2>${product.name}</h2>
                    <p>${product.description}</p>
                    <div class="search-price">
                        ₹${product.price}
                    </div>
                    <a
                        href="product.html?id=${product.id}"
                        class="search-btn">
                        View Details →
                    </a>
                </div>
            </div>
        `;
    });
}
displayProducts(productList);
searchInput.addEventListener("input", function () {
    const value =
        this.value.trim().toLowerCase();
    if (value === "") {
        displayProducts(productList);
        return;
    }
    const filtered = productList.filter(product => {
        return (
            product.name.toLowerCase().includes(value)
            ||
            product.category.toLowerCase().includes(value)
            ||
            (product.keywords &&
            product.keywords.toLowerCase().includes(value))
        );
    });
    displayProducts(filtered);
});