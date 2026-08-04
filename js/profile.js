const saveBtn = document.getElementById("saveProfile");
const fullName = document.getElementById("fullName");
const phone = document.getElementById("phone");
const email = document.getElementById("email");
const address = document.getElementById("address");
const city = document.getElementById("city");
const state = document.getElementById("state");
const pincode = document.getElementById("pincode");
const savedUser =
    JSON.parse(localStorage.getItem("userDetails"));
if(savedUser){
    fullName.value = savedUser.fullName || "";
    phone.value = savedUser.phone || "";
    email.value = savedUser.email || "";
    address.value = savedUser.address || "";
    city.value = savedUser.city || "";
    state.value = savedUser.state || "";
    pincode.value = savedUser.pincode || "";
}
saveBtn.addEventListener("click",()=>{
    const name = fullName.value.trim();
    const phoneNumber = phone.value.trim();
    const emailAddress = email.value.trim();
    const userAddress = address.value.trim();
    const userCity = city.value.trim();
    const userState = state.value.trim();
    const userPincode = pincode.value.trim();
    if(name===""){
        showToast("Please enter your full name.","error");
        return;
    }
    if(!/^[0-9]{10}$/.test(phoneNumber)){
        showToast("Enter a valid 10-digit phone number.","error");
        return;
    }
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)){
        showToast("Enter a valid email address.","error");
        return;
    }
    if(userAddress===""){
        showToast("Please enter your address.","error");
        return;
    }
    if(userCity===""){
        showToast("Please enter your city.","error");
        return;
    }
    if(userState===""){
        showToast("Please enter your state.","error");
        return;
    }
    if(!/^[0-9]{6}$/.test(userPincode)){
        showToast("Enter a valid 6-digit PIN code.","error");
        return;
    }
    const userDetails = {
        fullName: name,
        phone: phoneNumber,
        email: emailAddress,
        address: userAddress,
        city: userCity,
        state: userState,
        pincode: userPincode
    };
    localStorage.setItem(
        "userDetails",
        JSON.stringify(userDetails)
    );
    showToast("Profile updated successfully!");
});