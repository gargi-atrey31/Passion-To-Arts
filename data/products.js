const products = [
    {
        id: 1,
        category: "bookmarks",
        name: "Mandala Bookmark",
        price: 99,
        images: [
            "images/bookmarks/1.png",
            "images/bookmarks/1.1.png",
            "images/bookmarks/1.2.png"
        ],
        description: "Elegant handmade bookmark designed with beautiful mandala patterns. Perfect for gifting, reading and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 2 × 6 inches",
            "Tassel : Included",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "bookmark mandala reading book handmade gift stationery",
        page: "product.html?id=1"
    },
    {
        id: 2,
        category: "bookmarks",
        name: "Design Bookmark",
        price: 79,
        images: [
            "images/bookmarks/2.png",
            "images/bookmarks/2.1.png"
        ],
        description: "Elegant handmade bookmark designed with beautiful mandala patterns. Perfect for gifting, reading and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 2 × 6 inches",
            "Tassel : Included",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "bookmark design reading book handmade stationery gift",
        page: "product.html?id=2"
    },
    {
        id: 3,
        category: "bookmarks",
        name: "Floral Mandala Bookmark",
        price: 99,
        images: [
            "images/bookmarks/3.png",
            "images/bookmarks/3.1.png",
            "images/bookmarks/3.2.png"
        ],
        description: "Elegant handmade bookmark designed with beautiful floral mandala pattern. Perfect for gifting, reading and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 2 × 6 inches",
            "Tassel : Included",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "bookmark floral mandala flowers reading book handmade gift",
        page: "product.html?id=3"
    },
    {
        id: 4,
        category: "bookmarks",
        name: "Personalized Bookmark",
        price: 199,
        images: [
            "images/bookmarks/4.png",
            "images/bookmarks/4.1.jpg"
        ],
        description: "Elegant handmade personalized bookmark designed with beautiful floral mandala pattern. Perfect for gifting, reading and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 2 × 6 inches",
            "Tassel : Included",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "bookmark personalized customised custom name quote initials floral gift",
        page: "product.html?id=4"
    },
    {
        id: 5,
        category: "name_art",
        name: "Mandala Name Art",
        price: 999,
        images: [
            "images/name_art/2.png",
            "images/name_art/1.png"
        ],
        description: "Celebrate the beauty of friendship with a handcrafted personalized name art. Designed with intricate details and made just for you, it's a meaningful keepsake that adds warmth to any space and makes a perfect gift for your best friend.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 12 × 16 inches",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "name art mandala personalised custom wall decor home gift",
        page: "product.html?id=5"
    },
    {
        id: 6,
        category: "name_art",
        name: "Mandala Initials",
        price: 79,
        images: [
            "images/name_art/Screenshot 2026-07-11 at 2.34.36 PM.png",
            "images/name_art/2.1.jpg",
            "images/name_art/2.2.jpg",
            "images/name_art/2.3.jpg",
            "images/name_art/2.4.jpg"
        ],
        description: "Celebrate the beauty of friendship with a handcrafted personalized name initials. Designed with intricate details and made just for you. It makes a perfect gift for your best friend.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 5 × 5 inches",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "initial initials alphabet letter name art personalised custom mandala",
        page: "product.html?id=6"
    },
    {
        id: 7,
        category: "name_art",
        name: "Couple Name Art",
        price: 299,
        images: [
            "images/name_art/4.png",
            "images/name_art/4.1.png"
        ],
        description: "Celebrate your love with a handcrafted personalized Couple Name Art. Beautifully designed and customized with your names, it makes a timeless keepsake and a heartfelt gift for anniversaries, weddings, birthdays, or any special occasion.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 7 × 5 inches",
            "Customization : Free"
        ],
        customizable: true,
        keywords: "couple name art personalised custom anniversary wedding love gift",
        page: "product.html?id=7"
    },
    {
        id: 8,
        category: "paintings",
        name: "Mandala Painting",
        price: 599,
        images: [
            "images/paintings/1.1.png",
            "images/paintings/1.png"
        ],
        description: "A handcrafted mandala painting created with intricate details and premium materials. Each artwork is carefully designed to bring elegance, creativity, and a calming artistic touch to your space. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 15 × 15 inches"
        ],
        customizable: false,
        keywords: "mandala painting wall art decor handmade canvas home",
        page: "product.html?id=8"
    },
    {
        id: 9,
        category: "paintings",
        name: "Mandala x Krishna",
        price: 399,
        images: [
            "images/paintings/2.png",
            "images/paintings/2.1.png"
        ],
        description: "A handcrafted mandala painting created with intricate details and premium materials. The artwork is carefully designed to bring lord Krishna's blessings to your place. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 15 × 15 inches"
        ],
        customizable: false,
        keywords: "krishna mandala painting wall art decor lord krishna spiritual handmade",
        page: "product.html?id=9"
    },
    {
        id: 10,
        category: "paintings",
        name: "Dot Mandala",
        price: 499,
        images: [
            "images/paintings/3.png",
            "images/paintings/3.1.png",
            "images/paintings/3.2.png"
        ],
        description: "A handcrafted dot mandala painting created with intricate details and premium materials. The artwork is carefully designed with different sizes of dots to bring elegance and creativity to your space. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 15 × 15 inches"
        ],
        customizable: false,
        keywords: "dot mandala painting wall art decor handmade colourful",
        page: "product.html?id=10"
    },
    {
        id: 11,
        category: "paintings",
        name: "Floral Mandala",
        price: 299,
        images: [
            "images/paintings/4.1.png",
            "images/paintings/4.jpeg"
        ],
        description: "A handcrafted floral mandala painting created with intricate details and premium materials. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 15 × 15 inches"
        ],
        customizable: false,
        keywords: "floral mandala painting flowers wall art decor handmade",
        page: "product.html?id=11"
    },
    {
        id: 12,
        category: "paintings",
        name: "Mandala Painting",
        price: 199,
        images: [
            "images/paintings/5.jpeg"
        ],
        description: "A handcrafted mandala painting created with intricate details and premium materials. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material : 300 GSM Premium Card",
            "Size : 15 × 15 inches"
        ],
        customizable: false,
        keywords: "mandala painting mini wall art decor handmade",
        page: "product.html?id=12"
    },
    {
        id: 13,
        category: "accessories",
        name: "Heart Keychain",
        price: 99,
        images: [
            "images/accessories/1.png"
        ],
        description: "A handmade heart keychain created with great love and premium materials. Each piece is carefully designed to bring elegance, creativity, and a calming artistic touch to your supplies. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material :Premium Quality White Pearls",
            "Size : 3 inches"
        ],
        customizable: false,
        keywords: "heart keychain accessory key ring handmade gift cute",
        page: "product.html?id=13"
    },
    {
        id: 14,
        category: "accessories",
        name: "Bow Keychain",
        price: 99,
        images: [
            "images/accessories/2.png"
        ],
        description: "A handmade bow keychain created with great love and premium materials. Each piece is carefully designed to bring elegance, creativity, and a calming artistic touch to your supplies. Perfect for gifting purpose and personalized keepsakes.",
        details: [
            "Material :Premium Quality White Pearls",
            "Size : 3 inches"
        ],
        customizable: false,
        keywords: "bow keychain accessory key ring handmade cute gift",
        page: "product.html?id=14"
    }
];
window.products = products;
function getProducts() {

    const stored =
        JSON.parse(localStorage.getItem("products"));

    if (stored && Array.isArray(stored)) {
        return stored;
    }

    return products;

}

function saveProducts(productList) {

    localStorage.setItem(
        "products",
        JSON.stringify(productList)
    );

}