import api from './api.js';

async function renderCart() {
    const cartContainer = document.getElementById("cart-items");
    const totalContainer = document.getElementById("cart-total");
    if (!cartContainer) return;

    let cart = [];

    // 1. Try to get cart from Backend if logged in, otherwise use LocalStorage
    if (localStorage.getItem("token")) {
        const remoteCart = await api.get("/cart");
        cart = remoteCart.items || [];
        localStorage.setItem("cart", JSON.stringify(cart)); // Sync local
    } else {
        cart = JSON.parse(localStorage.getItem("cart")) || [];
    }

    if (cart.length === 0) {
        cartContainer.innerHTML = "<p>Your cart is empty.</p>";
        totalContainer.innerText = "0";
        return;
    }

    let total = 0;
    cartContainer.innerHTML = cart.map((item, index) => {
        const itemPrice = item.price || item.selectedPrice || 0;
        total += itemPrice * item.quantity;
        
        return `
            <div class="cart-item">
                <span>${item.name || 'Product'}</span>
                <span>Qty: ${item.quantity}</span>
                <span>₹${itemPrice * item.quantity}</span>
                <button onclick="removeFromCart(${index})">Remove</button>
            </div>
        `;
    }).join('');

    totalContainer.innerText = total;
}

window.removeFromCart = async (index) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));

    if (localStorage.getItem("token")) {
        await api.put("/cart", { items: cart });
    }
    renderCart();
};

window.checkout = () => {
    if (!localStorage.getItem("token")) {
        alert("Please login to checkout");
        window.location.href = "login.html";
    } else {
        window.location.href = "checkout.html";
    }
};

document.addEventListener("DOMContentLoaded", renderCart);
