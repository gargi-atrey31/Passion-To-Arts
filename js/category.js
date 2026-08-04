let productList =
    JSON.parse(localStorage.getItem("products")) || products;
const container = document.getElementById("productsGrid");
if (container) {
    const currentPage = window.location.pathname
        .split("/")
        .pop();
    let currentCategory = "";
    if (currentPage === "bookmarks.html")
        currentCategory = "bookmarks";
    else if (currentPage === "nameart.html")
        currentCategory = "name_art";
    else if (currentPage === "mandala.html")
        currentCategory = "paintings";
    else if (currentPage === "accessories.html")
        currentCategory = "accessories";
    const filtered = productList.filter(product =>
        product.category.toLowerCase() === currentCategory.toLowerCase()
    );
    container.innerHTML = "";
    filtered.forEach(product => {
        container.innerHTML += `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.images?.[0] || product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <h4>₹${product.price}</h4>
                <a href="product.html?id=${product.id}" class="view-btn">
                    View Details →
                </a>
            </div>
        </div>
        `;
    });
}