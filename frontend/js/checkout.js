import api from '../api.js';

const PAYMENT_UPI_ID = 'pavannadiu320@okhdfcbank'; // Replace with admin PhonePe UPI ID
const PAYMENT_PAYEE_NAME = 'RK Andhra Ruchulu';

function buildPhonePeLink(amount) {
    const payeeName = encodeURIComponent(PAYMENT_PAYEE_NAME);
    return `phonepe://pay?pa=${PAYMENT_UPI_ID}&pn=${payeeName}&am=${amount}&tn=Order%20Payment`;
}

function buildUPILink(amount) {
    const payeeName = encodeURIComponent(PAYMENT_PAYEE_NAME);
    return `upi://pay?pa=${PAYMENT_UPI_ID}&pn=${payeeName}&am=${amount}&tn=Order%20Payment`;
}

async function processPayment() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    try {
        const orderData = {
            items: cart,
            shippingAddress: {
                address: document.getElementById("address").value,
                city: document.getElementById("city").value,
                postalCode: document.getElementById("zip").value,
                country: document.getElementById("country").value || "India"
            }
        };

        const createdOrder = await api.post("/orders", orderData);
        if (!createdOrder._id) throw new Error("Failed to create local order");

        await api.post(`/orders/${createdOrder._id}/pay`);

        const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
        const phonePeUrl = buildPhonePeLink(totalAmount);

        window.location.href = phonePeUrl;

        setTimeout(() => {
            alert(`If PhonePe does not open automatically, use this UPI ID:\n${PAYMENT_UPI_ID}\nAmount: ₹${totalAmount}`);
        }, 800);
    } catch (error) {
        console.error("Payment error:", error);
        alert("Checkout failed: " + (error.message || "Please try again."));
    }
}

document.getElementById("place-order-btn")?.addEventListener("click", processPayment);