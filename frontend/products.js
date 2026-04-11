import api from './api.js';

async function loadProducts() {
    const productsContainer = document.getElementById("products-grid");
    if (!productsContainer) return;

    try {
        const products = await api.get("/products");
        
        productsContainer.innerHTML = products.map(product => `
            <div class="product-card">
                <img src="${product.image || 'placeholder.jpg'}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.category}</p>
                <div class="price-section">
                    <strong>₹${product.price}</strong>
                </div>
                <button onclick="addToCart('${product._id}', '${product.name}', ${product.price})">
                    Add to Cart
                </button>
            </div>
        `).join('');
    } catch (error) {
        console.error("Failed to load products:", error);
        productsContainer.innerHTML = "<p>Failed to load products. Please try again later.</p>";
    }
}

// Global function so HTML buttons can see it
window.addToCart = async (id, name, price) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    
    const existingItem = cart.find(item => item.product === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ product: id, name, price, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    
    // If user is logged in, sync with backend
    if (localStorage.getItem("token")) {
        await api.put("/cart", { items: cart });
    }
    
    alert(`${name} added to cart!`);
};

document.addEventListener("DOMContentLoaded", loadProducts);