import api from '../api.js';

// Load Razorpay Script Dynamically
const loadRazorpay = () => {
    return new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
};

async function processPayment() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    const res = await loadRazorpay();
    if (!res) {
        alert("Razorpay SDK failed to load. Are you online?");
        return;
    }

    try {
        // 1. Create the Local Order in our Database
        const orderData = {
            items: cart,
            shippingAddress: {
                address: document.getElementById("address").value,
                city: document.getElementById("city").value,
                postalCode: document.getElementById("zip").value,
                country: "India"
            }
        };

        const createdOrder = await api.post("/orders", orderData);
        if (!createdOrder._id) throw new Error("Failed to create local order");

        // 2. Request Razorpay Order ID from Backend
        const paymentData = await api.post("/payment/create-order", { orderId: createdOrder._id });

        // 3. Configure Razorpay Modal
        const options = {
            key: paymentData.key,
            amount: paymentData.amount,
            currency: paymentData.currency,
            name: "Andhra Ruchulu",
            description: "Authentic Pickles & Sweets",
            order_id: paymentData.id,
            handler: async function (response) {
                // 4. Verify Payment on Backend after user pays
                const verifyData = {
                    orderId: createdOrder._id,
                    razorpay_order_id: response.razorpay_order_id,
                    razorpay_payment_id: response.razorpay_payment_id,
                    razorpay_signature: response.razorpay_signature
                };

                const verification = await api.post("/payment/verify-payment", verifyData);

                if (verification.success) {
                    localStorage.removeItem("cart"); // Clear cart on success
                    alert("Payment Successful! Your order is being processed.");
                    window.location.href = "success.html";
                } else {
                    alert("Payment verification failed.");
                }
            },
            prefill: {
                name: localStorage.getItem("userName") || "",
                email: localStorage.getItem("userEmail") || ""
            },
            theme: { color: "#d32f2f" } // Andhra Red theme
        };

        const rzp = new window.Razorpay(options);
        rzp.open();

    } catch (error) {
        console.error("Payment Error:", error);
        alert("Checkout failed: " + error.message);
    }
}

document.getElementById("place-order-btn")?.addEventListener("click", processPayment);