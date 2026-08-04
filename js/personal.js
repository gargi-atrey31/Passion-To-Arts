const form = document.getElementById("personalForm");
const fullName = document.getElementById("fullName");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const address = document.getElementById("address");
const city = document.getElementById("city");
const state = document.getElementById("state");
const pincode = document.getElementById("pincode");
const savedUser = JSON.parse(localStorage.getItem("userDetails"));
if (savedUser) {
    fullName.value = savedUser.fullName || "";
    phone.value = savedUser.phone || "";
    email.value = savedUser.email || "";
    address.value = savedUser.address || "";
    city.value = savedUser.city || "";
    state.value = savedUser.state || "";
    pincode.value = savedUser.pincode || "";
}
form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (
        fullName.value.trim() === "" ||
        phone.value.trim() === "" ||
        email.value.trim() === "" ||
        address.value.trim() === "" ||
        city.value.trim() === "" ||
        state.value.trim() === "" ||
        pincode.value.trim() === ""
    ) {
        alert("Please fill all the required fields.");
        return;
    }
    const userDetails = {
        fullName: fullName.value.trim(),
        phone: phone.value.trim(),
        email: email.value.trim(),
        address: address.value.trim(),
        city: city.value.trim(),
        state: state.value.trim(),
        pincode: pincode.value.trim()
    };
    localStorage.setItem(
        "userDetails",
        JSON.stringify(userDetails)
    );
    alert("Details Saved Successfully!");
});
const cancelBtn = document.getElementById("cancelBtn");
if (cancelBtn) {
    cancelBtn.addEventListener("click", function () {
        window.location.href = "profile.html";
    });
}