const addButtons = document.querySelectorAll(".add-btn");
const cartItemsContainer = document.querySelector(".cart-items");
const grandTotalEl = document.getElementById("grandTotal");

let cart = {};

// Add item
addButtons.forEach(button => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        if (cart[name]) {
            cart[name].qty++;
        } else {
            cart[name] = { price, qty: 1 };
        }
        renderCart();
    });
});

// Render cart
function renderCart() {
    cartItemsContainer.innerHTML = "";
    let grandTotal = 0;

    for (let item in cart) {
        const { price, qty } = cart[item];
        const total = price * qty;
        grandTotal += total;

        const cartItem = document.createElement("div");
        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div class="cart-name">${item}</div>
            <div class="cart-controls">
                <button onclick="decreaseQty('${item}')">-</button>
                <span>${qty}</span>
                <button onclick="increaseQty('${item}')">+</button>
            </div>
            <div class="cart-price">₹${total}</div>
            <button class="remove-btn" onclick="removeItem('${item}')">✕</button>
        `;

        cartItemsContainer.appendChild(cartItem);
    }

    grandTotalEl.textContent = grandTotal;
}

// Increase quantity
function increaseQty(item) {
    cart[item].qty++;
    renderCart();
}

// Decrease quantity
function decreaseQty(item) {
    cart[item].qty--;
    if (cart[item].qty === 0) {
        delete cart[item];
    }
    renderCart();
}

// Remove item
function removeItem(item) {
    delete cart[item];
    renderCart();
}
