async function payNow(totalAmount) {

    const res = await fetch("http://localhost:5000/api/payment/create-order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ amount: totalAmount })
    });

    const order = await res.json();

    const options = {
        key: "YOUR_KEY_ID", // from Razorpay
        amount: order.amount,
        currency: "INR",
        name: "RK Andhra Ruchulu",
        description: "Food Order Payment",
        order_id: order.id,

        handler: function (response) {
            verifyPayment(response);
        },

        theme: {
            color: "#ff6600"
        }
    };

    const rzp = new Razorpay(options);
    rzp.open();
}


async function verifyPayment(response) {

    const res = await fetch("http://localhost:5000/api/payment/verify", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(response)
    });

    const data = await res.json();

    if (data.success) {
        alert("Payment Successful ✅");
        window.location.href = "order-confirmation.html";
    } else {
        alert("Payment Failed ❌");
    }
}
