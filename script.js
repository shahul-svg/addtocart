
const cart = [];
const addButtons = document.querySelectorAll("button");
const cartCount = document.getElementById("cart-count");
const cartBox = document.createElement("div");
cartBox.id = "cart-box";
cartBox.style.position = "fixed";
cartBox.style.top = "0";
cartBox.style.right = "-100%";
cartBox.style.width = "300px";
cartBox.style.height = "100%";
cartBox.style.background = "white";
cartBox.style.boxShadow = "-2px 0 10px rgba(0,0,0,0.2)";
cartBox.style.padding = "20px";
cartBox.style.transition = "0.4s";
cartBox.style.overflowY = "auto";
cartBox.style.zIndex = "100";
document.body.appendChild(cartBox);
const closeBtn = document.createElement("button");
closeBtn.innerText = "Close";
closeBtn.style.marginBottom = "10px";
closeBtn.onclick = toggleCart;
cartBox.appendChild(closeBtn);
const cartItemsDiv = document.createElement("div");
cartBox.appendChild(cartItemsDiv);
addButtons.forEach((btn, index) => {
    btn.addEventListener("click", () => {
        const card = btn.parentElement;
        const name = card.querySelector("p:nth-child(2)").innerText;
        const price = card.querySelector("p:nth-child(3)").innerText;
        const imgSrc = card.querySelector("img").src;
        cart.push({ name, price, imgSrc });
        updateCartUI();
    });
});
function toggleCart() {
    if (cartBox.style.right === "0px") {
        cartBox.style.right = "-100%";
    } else {
        cartBox.style.right = "0px";
    }
}
function updateCartUI() {
    cartCount.innerText = cart.length;
    cartItemsDiv.innerHTML = "<h3>Your Cart</h3>";
    cart.forEach((item, index) => {
        const itemDiv = document.createElement("div");
        itemDiv.style.borderBottom = "1px solid black";
        itemDiv.style.padding = "10px 0";
        itemDiv.innerHTML = `
            <img src="${item.imgSrc}" alt="${item.name}" width="50">
            <strong>${item.name}</strong><br>
            <span>${item.price}</span><br>
            <button onclick="removeItem(${index})" style="margin-top:5px">Remove</button>
        `;
        cartItemsDiv.appendChild(itemDiv);
    });
}
function removeItem(index) {
    cart.splice(index, 1);
    updateCartUI();
}
