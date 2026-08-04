const whatsappBtn = document.querySelector(".whatsapp-btn");
if (whatsappBtn) {
    whatsappBtn.addEventListener("click", () => {
        const message = encodeURIComponent(
            "Hello! I would like to place an order from Passion To Arts."
        );
        window.open(
            `https://wa.me/918302543224?text=${message}`,
            "_blank"
        );
    });
}