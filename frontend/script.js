// ============ SECURITY: XSS & INPUT VALIDATION ============

function sanitizeHTML(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 100;
}

function validatePhone(phone) {
    const phoneRegex = /^[0-9]{10,15}$/;
    return phoneRegex.test(phone.replace(/\D/g, ''));
}

function validatePasswordStrength(password) {
    const errors = [];
    if (password.length < 8) errors.push('Min 8 characters');
    if (!/[A-Z]/.test(password)) errors.push('Uppercase letter required');
    if (!/[a-z]/.test(password)) errors.push('Lowercase letter required');
    if (!/[0-9]/.test(password)) errors.push('Number required');
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) errors.push('Special character required');
    return errors;
}

function isValidUPIFormat(upiId) {
    const upiRegex = /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z0-9]{2,}$/;
    return upiRegex.test(upiId);
}

// static fallback list; will be replaced by backend data if available
let products = [];
const BACKEND_HOST = window.location.hostname || 'localhost';
const API_BASE = `http://${BACKEND_HOST}:5000`;

// ============ SECURITY: UPI & PAYMENT DATA (READ-ONLY) ============
// These values are server-controlled and validated server-side
// Frontend values are for display only
const PAYMENT_UPI_ID = 'pavannadiu320@okhdfcbank';
const PAYMENT_PAYEE_NAME = 'RK Andhra Ruchulu';

// Load products from API
async function loadProducts() {
    try {
        const response = await fetch(`${API_BASE}/api/products`);
        if (!response.ok) throw new Error('Failed to load products');
        products = await response.json();
        displayProducts(products);
    } catch (error) {
        // Silently log error - functionality still works with fallback or cached data
        console.error('Error loading products:', error);
    }
}

const translations = {
    en: {
        siteTitle: "RK Andhra Ruchulu",
        siteTagline: "Authentic Homemade Andhra Foods",
        heroTitle: "Fresh • Homemade • Authentic",
        heroSubtitle: "Traditional Andhra Pickles, Snacks & Sweets Delivered to Your Doorstep",
        searchPlaceholder: "Search for pickles, snacks, chikkis...",
        contactHeader: "Contact Us",
        contactIntro: "If you have any questions or would like to place an order, please reach out to our administrator:",
        phoneLabel: "Phone:",
        emailLabel: "Email:",
        footerContact: "Contact: +91 96769 14819 | pavannaidu320@gmail.com",
        loginLink: "Login",
        registerLink: "Register",
        contactLink: "Contact",
        homeLink: "Home",
        catAll: "All",
        catVegPickles: "Veg Pickles",
        catNonVegPickles: "Non-Veg Pickles",
        catSnacks: "Snacks",
        catChikkis: "Chikkis",
        catLaddus: "Laddus",
        catPowders: "Powders",
        regHeader: "Create Account",
        loginHeader: "Login",
        regButton: "Register",
        loginButton: "Login",
        fillAllFields: "Please fill all fields",
        regSuccess: "Registration Successful!",
        loginSuccess: "Login Successful!",
        noAccount: "No account found. Please register.",
        invalidCredentials: "Invalid Email/Phone or Password",
        loginTitle: "Login",
        loginBtn: "Login",
        emailOrPhone: "Email or Phone Number",
        password: "Password",
        dontHaveAccount: "Don't have account?",
        createAccount: "Create Account",
        fullName: "Full Name",
        emailAddress: "Email Address",
        phoneNumber: "Phone Number",
        location: "Location / Address",
        registerBtn: "Register",
        alreadyHaveAccount: "Already have account?"
    },
    te: {
        siteTitle: "ఆంధ్ర రుచులు",
        siteTagline: "అసలు హోమ్మేడ్ ఆంధ్రా ఆహారాలు",
        heroTitle: "తాజా • ఇంటి స్వలపులాది • అసలు",
        heroSubtitle: "సాంప్రదాయ ఆంధ్రా పికిల్స్, స్నాక్స్ & స్వీట్‌లు మీ దరికి డెలివరీ చేయబడతాయి",
        searchPlaceholder: "పికిల్స్, స్నాక్స్, చిక్కీస్ కోసం శోధించండి",
        contactHeader: "మమ్మల్ని సంప్రదించండి",
        contactIntro: "మీకు ఎలాంటి ప్రశ్నలు ఉన్నా లేదా ఆర్డర్ పెట్టాలనుకుంటే, దయచేసి మా అడ్మిన్‌ను సంప్రదించండి:",
        phoneLabel: "ఫోన్:",
        emailLabel: "ఇమెయిల్:",
        footerContact: "సంప్రదించండి: +91 96769 14819 | pavannaidu320@gmail.com",
        loginLink: "లాగిన్",
        registerLink: "రెజిస్టర్",
        contactLink: "సంప్రదించండి",
        homeLink: "హోమ్",
        catAll: "అన్నీ",
        catVegPickles: "ఆహారి పికిల్స్",
        catNonVegPickles: "నాన్-వెజ్ పికిల్స్",
        catSnacks: "స్నాక్స్",
        catChikkis: "చిక్కీస్",
        catLaddus: "లడ్డూ",
        catPowders: "పొడులు",
        regHeader: "ఖాతాను క్రియేట్ చేయండి",
        loginHeader: "లాగిన్",
        regButton: "రెజిస్టర్",
        loginButton: "లాగిన్",
        fillAllFields: "దయచేసి అన్ని ఫీల్డ్‌లను పూరించండి",
        regSuccess: "నమోదు విజయవంతంగా జరిగింది!",
        loginSuccess: "లాగిన్ విజయవంతమైంది!",
        noAccount: "ఖాతా కనిపించలేదు. దయచేసి నమోదవండి.",
        invalidCredentials: "చెల్లని ఇమెయిల్/ఫోన్ లేదా పాస్వర్డ్"
    },
    kn: {
        siteTitle: "ఆంధ్ర రుచులు",
        siteTagline: "ప్రామాణిక ಮನೆಯಿಂದ తಯారಿಸಲಾಗిన ఆంధ్రా ఆహಾರలు",
        heroTitle: "ತಾಜಾ • ಮನೆಯಿಂದ gemaakt • ಪ್ರಾಮಾಣಿಕ",
        heroSubtitle: "ಸಾಂಪ್ರದಾಯಿಕ ఆంధ్రా పిక్లುಗಳು, ಸ್ನಾಕ್ಸ್ ಮತ್ತು ಸಿಹಿತಿಂಡಿಗಳು ನಿಮ್ಮ ದ್ವಾರಕ್ಕೆ ತಲುಪುತ್ತವೆ",
        searchPlaceholder: "పిక్లుపులు, ಸ್ನಾಕ್‌లు, చిక్కీలు కోసం శోధಿಸಿ",
        contactHeader: "ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ",
        contactIntro: "ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿದ್ದರೂ ಅಥವಾ ಆರ್ಡರ್‌ ಅನ್ನು ರಚಿಸಲು, ದಯವಿಟ್ಟು ನಮ್ಮ ಆಡ್ಮಿನ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ:",
        phoneLabel: "ದೂರವಾಣಿ:",
        emailLabel: "ಇಮೇಲ್:",
        footerContact: "ಸಂಪರ್ಕಿಸಿ: +91 96769 14819 | pavannaidu320@gmail.com",
        loginLink: "ಲಾಗಿನ್",
        registerLink: "ನೋಂದಣಿ",
        contactLink: "ಸಂಪರ್ಕಿಸಿ",
        homeLink: "ಮುಖಪುಟ",
        catAll: "ಎಲ್ಲ",
        catVegPickles: "ಶಾಕಾಹಾರಿ ಪಿಕ್ಲುಗಳು",
        catNonVegPickles: "ನಾನ್-ವೆಗ್ ಪಿಕ್ಲುಗಳು",
        catSnacks: "స్నాక్స్",
        catChikkis: "ಚಿಕ್ಕೀಸ್",
        catLaddus: "ಲಡ್ಡುಗಳು",
        catPowders: "ಪುಡಿ",
        regHeader: "ಖಾತೆ ರಚಿಸಿ",
        loginHeader: "ಲಾಗಿನ್",
        regButton: "ನೋಂದಣಿ",
        loginButton: "ಲಾಗಿನ್",
        fillAllFields: "ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಕ್ಷೇತ್ರಗಳನ್ನು ಭರ್ತಿಮಾಡಿ",
        regSuccess: "ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಯಿತು!",
        loginSuccess: "ಲಾಗಿನ್ ಯಶಸ್ವಿಯಾಯಿತು!",
        noAccount: "ಖಾತೆ ಕಂಡುಬರಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನೋಂದಣಿಯಾಗಲು.",
        invalidCredentials: " ಅಮಾನ್ಯ ಇಮೇಲ್/ಫೋನ್ ಅಥವಾ ಪಾಸ್ವರ್ಡ್",
        loginTitle: "ಲಾಗಿನ್",
        loginBtn: "ಲಾಗಿನ್",
        emailOrPhone: "ಇಮೇಲ್ ಅಥವಾ ಫೋನ್ ಸಂಖ್ಯೆ",
        password: "ಪಾಸ್ವರ್ಡ್",
        dontHaveAccount: "ಖಾತೆ ಇಲ್ಲವೇ?",
        createAccount: "ಖಾತೆ ರಚಿಸಿ",
        fullName: "ಪೂರ್ಣ ಹೆಸರು",
        emailAddress: "ಇಮೇಲ್ ವಿಳಾಸ",
        phoneNumber: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
        location: "ಸ್ಥಳ / ವಿಳಾಸ",
        registerBtn: "ನೋಂದಣಿ",
        alreadyHaveAccount: "ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?"
    }
};

let currentLang = localStorage.getItem("lang") || "en";

function t(key) {
    const langObj = translations[currentLang] || translations["en"];
    return langObj[key] !== undefined ? langObj[key] : translations["en"][key] || "";
}

function changeLanguage(lang) {
    if (!translations[lang]) lang = "en";
    currentLang = lang;
    localStorage.setItem("lang", lang);

    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.dataset.i18n;
        const text = t(key);
        if (text) el.textContent = text;
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
        const key = el.dataset.i18nPlaceholder;
        const text = t(key);
        if (text) el.placeholder = text;
    });

    // update category labels if present
    document.querySelectorAll(".category-slider button").forEach(btn => {
        const key = btn.dataset.i18n;
        if (key) {
            const text = t(key);
            if (text) btn.textContent = text;
        }
    });

    // update footer contact if exists
    const footer = document.querySelector(".main-footer p.contact-info");
    if (footer) footer.textContent = t("footerContact");
}

// Backwards-compatible alias used by some injected code
function applyTranslations(lang) {
    changeLanguage(lang);
}
// ================= DISPLAY PRODUCTS =================

function displayProducts(productArray) {

    // ensure prices object exists for backward compatibility
    productArray.forEach(product => {
        if (!product.prices) {
            product.prices = { default: product.price || 0 };
        }
    });



    const container = document.getElementById("product-container");
    container.innerHTML = "";

    if (productArray.length === 0) {
        container.innerHTML = "<h2>No products found</h2>";
        return;
    }

    productArray.forEach(product => {

        let priceOptions = "";

        for (let weight in product.prices) {
            priceOptions += `
                <option value="${product.prices[weight]}">
                    ${weight} - ₹${product.prices[weight]}
                </option>
            `;
        }

        // Determine stock status
        const isInStock = product.quantity && product.quantity > 0;
        const stockDisplay = isInStock 
            ? `<span style="color: #28a745; font-weight: 600;">✓ In Stock (${product.quantity})</span>`
            : `<span style="color: #dc3545; font-weight: 600;">✗ Out of Stock</span>`;

        container.innerHTML += `
            <div class="product-card">
                <img class="product-image" src="${product.image && product.image.trim() ? product.image : 'https://via.placeholder.com/260x180?text=No+Image'}"
                     alt="${product.name || 'Product'}">
                <h3>${product.name || 'Unnamed Product'}</h3>
                
                <div style="margin: 8px 0; font-size: 12px;">
                    ${stockDisplay}
                </div>

                <select id="price-${product._id}" ${!isInStock ? 'disabled' : ''}>
                    ${priceOptions}
                </select>

                <button class="add-to-cart-btn" data-product-id="${product._id}" ${!isInStock ? 'disabled' : ''} title="${!isInStock ? 'This product is out of stock' : ''}">
                    ${isInStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
                
                ${!isInStock ? '<p style="color: #dc3545; font-size: 11px; margin-top: 5px;">Please wait until this item comes in stock</p>' : ''}
            </div>
        `;
    });

    attachProductImageErrorHandlers();
}


function attachProductImageErrorHandlers() {
    const images = document.querySelectorAll('.product-image');
    images.forEach(img => {
        img.onerror = function() {
            this.onerror = null;
            this.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIW2NgYGD4DwABAgEAjGRfLwAAAABJRU5ErkJggg==';
        };
    });
}

// ================= CATEGORY FILTER =================

function filterCategory(category) {

    if (category === "All") {
        displayProducts(products);
        return;
    }

    // match exact or partial for categories like "Special Laddus"
    const filtered = products.filter(product =>
        product.category === category ||
        product.category.includes(category)
    );

    displayProducts(filtered);
}


// ================= SEARCH =================

function searchProducts() {

    const value = document
        .getElementById("search-input")
        .value
        .toLowerCase();

    const filtered = products.filter(product =>
        product.name.toLowerCase().includes(value)
    );

    displayProducts(filtered);
}


// ================= CART SYSTEM =================

let cart = [];

// load saved cart from backend if logged in
async function loadCart() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const apiUrl = `${API_BASE}/api/cart`;
        const res = await fetch(apiUrl, {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (res.ok) {
            const saved = await res.json();
            cart = saved.items.map(i => {
                const productRef = i.product || {};
                return {
                    id: (productRef._id || productRef).toString(),
                    price: i.selectedPrice || i.price || 0,
                    quantity: i.quantity,
                    option: i.variant || '',
                    name: typeof productRef === 'object' ? productRef.name || '' : ''
                };
            });
            updateCart();
        }
    } catch (e) {
        console.error('could not load cart', e);
    }
}

// send current cart to backend (will replace existing)
async function syncCart() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const items = cart.map(i => ({ product: i.id, quantity: i.quantity, selectedPrice: i.price, variant: i.option }));
        const apiUrl = `${API_BASE}/api/cart`;
        await fetch(apiUrl, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            },
            body: JSON.stringify({ items })
        });
    } catch (e) {
        console.error('failed to sync cart', e);
    }
}



// ================= ADD TO CART WITH ANIMATION =================

function addToCart(productId) {

    const product = products.find(p => p._id === productId);
    if (!product) return;

    // Check if product is in stock
    if (!product.quantity || product.quantity <= 0) {
        alert('❌ This product is out of stock. Please wait until it comes in stock.');
        return;
    }

    const select = document.getElementById(`price-${productId}`);
    const optionText = select.options[select.selectedIndex].text;
    const price = parseInt(select.value);

    // Check if item already exists (same product + same weight)
    const existingItem = cart.find(item =>
        item.id === productId && item.option === optionText
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: productId,
            name: product.name,
            option: optionText,
            price: price,
            quantity: 1
        });
    }

    updateCart();
    
    // Show toast notification
    showToastNotification(`✅ ${product.name} added to cart!`);
    
    // Animate cart icon
    const stickyCart = document.getElementById('sticky-cart');
    if (stickyCart) {
        stickyCart.classList.add('cart-bounce');
        setTimeout(() => stickyCart.classList.remove('cart-bounce'), 600);
    }
}

// Toast notification system
function showToastNotification(message) {
    let toastContainer = document.getElementById('toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.id = 'toast-container';
        document.body.appendChild(toastContainer);
    }
    
    const toast = document.createElement('div');
    toast.className = 'toast-notification';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('toast-show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('toast-show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}


// ================= UPDATE CART =================

function updateCart() {

    const cartItems = document.getElementById("cart-items");
    const totalElement = document.getElementById("total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        // fill missing name if products have been loaded
        if (!item.name) {
            const p = products.find(p => p._id === item.id);
            if (p) item.name = p.name;
            if (item.price == null && p && p.prices) {
                item.price = Object.values(p.prices)[0];
            }
        }

        total += item.price * item.quantity;
        count += item.quantity;

        cartItems.innerHTML += `
            <li class="cart-item" data-product-id="${item.id}" data-option="${encodeURIComponent(item.option)}">
                <div>
                    <strong>${item.name}</strong><br>
                    <small>${item.option}</small>
                </div>

                <div class="qty-controls">
                    <button class="change-qty-btn" data-change="-1">−</button>
                    <span>${item.quantity}</span>
                    <button class="change-qty-btn" data-change="1">+</button>
                </div>

                <div>
                    ₹${item.price * item.quantity}
                </div>

                <button class="remove-item-btn">
                    ❌
                </button>
            </li>
        `;
    });

    totalElement.innerText = "Total: ₹" + total;
    cartCount.innerText = count;

    // persist cart if user logged in
    syncCart();
}


// ================= CHANGE QUANTITY =================

function changeQty(id, option, change) {

    const item = cart.find(i =>
        i.id === id && i.option === option
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(i =>
            !(i.id === id && i.option === option)
        );
    }

    updateCart();
}


// ================= REMOVE ITEM =================

function removeItem(id, option) {

    cart = cart.filter(item =>
        !(item.id === id && item.option === option)
    );

    updateCart();
}


// ================= TOGGLE CART =================

function toggleCart() {

    const popup = document.getElementById("cart-popup");

    popup.style.display =
        popup.style.display === "block" ? "none" : "block";
}


// ================= WHATSAPP ORDER =================

function orderWhatsApp() {
    if (cart.length === 0) {
        alert("Cart is empty!");
        return;
    }

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    pendingOrderData = {
        amount: totalAmount,
        items: cart.map(item => ({
            product: item.id,
            name: item.name,
            variant: item.option,
            quantity: item.quantity,
            price: item.price
        }))
    };

    showPaymentModal(totalAmount);
}

function showPaymentModal(amount) {
    const paymentModal = document.getElementById('payment-modal');
    const paymentAmount = document.getElementById('payment-amount');
    const screenshotInput = document.getElementById('payment-screenshot');

    if (paymentAmount) {
        paymentAmount.textContent = '₹' + amount;
    }
    if (screenshotInput) {
        screenshotInput.value = '';
    }
    
    // Generate UPI QR code with auto-filled amount
    generateUPIQRCode(amount);
    
    if (paymentModal) {
        paymentModal.style.display = 'block';
    }
}

function generateUPIQRCode(amount) {
    const qrContainer = document.getElementById('qr-code-container');
    if (!qrContainer) return;
    
    // Clear previous QR code
    qrContainer.innerHTML = '';
    
    // Create UPI link with amount parameter - auto-fills amount in PhonePe/Google Pay when scanned
    const upiLink = `upi://pay?pa=${PAYMENT_UPI_ID}&pn=${encodeURIComponent(PAYMENT_PAYEE_NAME)}&am=${amount}&tr=Order${Date.now()}`;
    
    try {
        // Generate QR code using qrcode.js library
        new QRCode(qrContainer, {
            text: upiLink,
            width: 200,
            height: 200,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    } catch (error) {
        console.error('Error generating QR code:', error);
        qrContainer.innerHTML = '<p style="color:red;">Unable to generate QR code</p>';
    }
}

function closePaymentModal() {
    const paymentModal = document.getElementById('payment-modal');
    if (paymentModal) {
        paymentModal.style.display = 'none';
    }
    pendingOrderData = null;
}

function copyUPIId(event) {
    const upiTextEl = document.getElementById('upi-id-text');
    if (!upiTextEl) return;
    const upiId = upiTextEl.textContent.trim();
    navigator.clipboard.writeText(upiId).then(() => {
        const button = event.target;
        const original = button.textContent;
        button.textContent = 'Copied!';
        setTimeout(() => { button.textContent = original; }, 2000);
    }).catch(() => {
        alert('Unable to copy UPI ID. Please try manually.');
    });
}

// ================= ONLINE PAYMENT / API ORDER =================

// Store current order data for payment
let pendingOrderData = null;

// Function to be called after successful payment
async function confirmPaymentAndOrder() {
    if (!pendingOrderData) {
        alert('Payment data not found. Please try again.');
        return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login and try again.');
        return;
    }

    const screenshotInput = document.getElementById('payment-screenshot');
    if (!screenshotInput || screenshotInput.files.length === 0) {
        alert('Please upload your payment screenshot before sending the order.');
        return;
    }

    try {
        const createRes = await fetch(`${API_BASE}/api/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            },
            body: JSON.stringify({ items: pendingOrderData.items })
        });

        if (!createRes.ok) {
            const err = await createRes.json();
            throw new Error(err.message || 'Failed to create order');
        }

        const order = await createRes.json();
        const payRes = await fetch(`${API_BASE}/api/orders/${order._id}/pay`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            }
        });

        if (!payRes.ok) {
            const err = await payRes.json();
            throw new Error(err.message || 'Unable to mark order as paid');
        }

        const formData = new FormData();
        formData.append('screenshot', screenshotInput.files[0]);

        const uploadRes = await fetch(`${API_BASE}/api/orders/${order._id}/screenshot`, {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + token },
            body: formData
        });

        if (!uploadRes.ok) {
            const err = await uploadRes.json();
            throw new Error(err.message || 'Screenshot upload failed');
        }

        const uploadData = await uploadRes.json();
        const origin = API_BASE;
        const screenshotUrl = uploadData.screenshotUrl ? `${origin}${uploadData.screenshotUrl}` : '';

        const whatsappNumber = '919676914819';
        const receiptItems = pendingOrderData.items.map(item => `${item.name || item.product}${item.variant ? ` (${item.variant})` : ''} x ${item.quantity} = ₹${item.price * item.quantity}`).join('\n');
        let receiptMessage = `Hello, I have completed the PhonePe payment for my order.\nOrder ID: ${order._id}\nAmount: ₹${pendingOrderData.amount}\n\nItems:\n${receiptItems}`;
        if (screenshotUrl) {
            receiptMessage += `\n\nPayment Screenshot: ${screenshotUrl}`;
        }
        receiptMessage += `\n\nPlease confirm my order.`;

        const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(receiptMessage)}`;
        window.open(whatsappUrl, '_blank');

        alert('✅ Order saved and proof uploaded. WhatsApp opened with order details. Please send the message to confirm.');
        closePaymentModal();
        
        // Auto-reload page after 2 seconds to refresh stock values
        setTimeout(() => {
            window.location.reload();
        }, 2000);
    } catch (e) {
        console.error('Order error:', e);
        alert('An error occurred while placing order: ' + (e.message || 'Please try again.'));
    }
}


// ================= LOGIN / USER HANDLING =================

function checkLogin() {
    const logged = localStorage.getItem("loggedIn") === "true";
    const welcomeSpan = document.getElementById("welcome-user");
    const headerRight = document.querySelector(".header-right");

    if (logged) {
        const user = JSON.parse(localStorage.getItem("user")) || {};
        if (welcomeSpan) {
            welcomeSpan.textContent = `Welcome, ${user.name || "Guest"}`;
        }

        if (headerRight) {
            headerRight.innerHTML = '';
            if (user.isAdmin) {
                const adminLink = document.createElement('a');
                adminLink.href = 'admin.html';
                adminLink.className = 'auth-btn';
                adminLink.textContent = 'Admin';
                headerRight.appendChild(adminLink);
            } else {
                const ordersLink = document.createElement('a');
                ordersLink.href = 'orders.html';
                ordersLink.className = 'auth-btn';
                ordersLink.textContent = 'Orders';
                headerRight.appendChild(ordersLink);
            }

            const logoutLink = document.createElement('a');
            logoutLink.href = '#';
            logoutLink.className = 'auth-btn';
            logoutLink.dataset.i18n = 'logout';
            logoutLink.textContent = 'Logout';
            logoutLink.addEventListener('click', event => {
                event.preventDefault();
                logout();
            });
            headerRight.appendChild(logoutLink);

            const lang = localStorage.getItem('lang') || 'en';
            applyTranslations(lang);
        }
    }
}

async function loadUserOrders() {
    const ordersContainer = document.getElementById('orders-list');
    if (!ordersContainer) return;

    const token = localStorage.getItem('token');
    if (!token) {
        ordersContainer.innerHTML = '<p>Please login to view your orders.</p>';
        return;
    }

    ordersContainer.innerHTML = '<p>Loading your orders...</p>';
    try {
        const res = await fetch(`${API_BASE}/api/orders`, {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.message || 'Unable to fetch orders');
        }

        const orders = await res.json();
        if (!orders.length) {
            ordersContainer.innerHTML = '<p>No orders found yet.</p>';
            return;
        }

        ordersContainer.innerHTML = orders.map(order => {
            const itemLines = (order.items || []).map(item => {
                const itemProduct = item.product || {};
                let name = item.name || (typeof itemProduct === 'object' ? itemProduct.name : '');
                let image = item.image || (typeof itemProduct === 'object' ? itemProduct.image : '');
                if (!name && typeof itemProduct === 'string') {
                    const catalogItem = products.find(p => p._id === itemProduct || p.id === itemProduct);
                    if (catalogItem) {
                        name = catalogItem.name;
                        image = catalogItem.image || image;
                    }
                }
                if (!name && typeof itemProduct === 'object' && itemProduct._id) {
                    const catalogItem = products.find(p => p._id === itemProduct._id || p.id === itemProduct._id);
                    if (catalogItem) {
                        name = catalogItem.name;
                        image = catalogItem.image || image;
                    }
                }
                if (!name) {
                    name = 'Item';
                }
                const variant = item.variant || (typeof itemProduct === 'object' ? itemProduct.variant : '');
                const quantity = Number(item.quantity) || 0;
                const itemTotal = Number(item.price || 0) * quantity;
                return `<li style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
                            <img src="${image || 'https://via.placeholder.com/40?text=No'}" alt="${name}" style="width:40px; height:40px; object-fit:cover; border-radius:6px; border:1px solid #eee;" onerror="this.src='https://via.placeholder.com/40?text=No'" />
                            ${name}${variant ? ` (${variant})` : ''} — Qty: ${quantity} — ₹${itemTotal}
                        </li>`;
            }).join('');
            const screenshotLink = order.paymentScreenshotUrl
                ? `<a href="${order.paymentScreenshotUrl}" target="_blank" rel="noopener">View payment proof</a>`
                : 'No screenshot uploaded yet';

            return `
                <div class="order-card">
                    <div class="order-card-header">
                        <div><strong>Order ID:</strong> ${order._id.slice(-6)}</div>
                        <div><strong>Status:</strong> ${order.status || 'pending'}</div>
                    </div>
                    <div class="order-card-row"><strong>Payment:</strong> ${order.paymentStatus || 'unpaid'}</div>
                    <div class="order-card-row"><strong>Total:</strong> ₹${order.totalPrice}</div>
                            <div class="order-card-row"><strong>Items:</strong></div>
                    <ul>${itemLines}</ul>
                    <div class="order-card-row"><strong>Payment proof:</strong> ${screenshotLink}</div>
                </div>
            `;
        }).join('');
    } catch (e) {
        console.error(e);
        ordersContainer.innerHTML = `<p>Error loading orders: ${e.message}</p>`;
    }
}

function logout() {
    localStorage.removeItem("loggedIn");
    // optionally clear cart or redirect
    window.location.reload();
}

function attachIndexEventHandlers() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('keyup', searchProducts);
    }

    const categoryButtons = document.querySelectorAll('.category-filter-btn');
    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterCategory(button.dataset.category);
        });
    });

    const stickyCart = document.getElementById('sticky-cart');
    if (stickyCart) {
        stickyCart.addEventListener('click', toggleCart);
    }

    const orderWhatsAppBtn = document.getElementById('order-whatsapp-btn');
    if (orderWhatsAppBtn) {
        orderWhatsAppBtn.addEventListener('click', orderWhatsApp);
    }

    const paymentCloseBtn = document.getElementById('payment-close-btn');
    if (paymentCloseBtn) {
        paymentCloseBtn.addEventListener('click', closePaymentModal);
    }

    const copyUpiBtn = document.getElementById('copy-upi-btn');
    if (copyUpiBtn) {
        copyUpiBtn.addEventListener('click', copyUPIId);
    }

    const confirmPaymentBtn = document.getElementById('confirm-payment-btn');
    if (confirmPaymentBtn) {
        confirmPaymentBtn.addEventListener('click', confirmPaymentAndOrder);
    }

    const cancelPaymentBtn = document.getElementById('cancel-payment-btn');
    if (cancelPaymentBtn) {
        cancelPaymentBtn.addEventListener('click', closePaymentModal);
    }

    const productContainer = document.getElementById('product-container');
    if (productContainer) {
        productContainer.addEventListener('click', event => {
            const button = event.target.closest('.add-to-cart-btn');
            if (!button) return;
            const productId = button.dataset.productId;
            if (productId) addToCart(productId);
        });
    }

    const cartItems = document.getElementById('cart-items');
    if (cartItems) {
        cartItems.addEventListener('click', event => {
            const qtyButton = event.target.closest('.change-qty-btn');
            if (qtyButton) {
                const listItem = qtyButton.closest('.cart-item');
                if (!listItem) return;
                const productId = listItem.dataset.productId;
                const option = decodeURIComponent(listItem.dataset.option || '');
                const change = parseInt(qtyButton.dataset.change, 10);
                if (productId && !isNaN(change)) {
                    changeQty(productId, option, change);
                }
                return;
            }

            const removeButton = event.target.closest('.remove-item-btn');
            if (removeButton) {
                const listItem = removeButton.closest('.cart-item');
                if (!listItem) return;
                const productId = listItem.dataset.productId;
                const option = decodeURIComponent(listItem.dataset.option || '');
                if (productId) {
                    removeItem(productId, option);
                }
            }
        });
    }

    const logoutLink = document.getElementById('logout-link');
    if (logoutLink) {
        logoutLink.addEventListener('click', event => {
            event.preventDefault();
            logout();
        });
    }

    const languageSelect = document.getElementById('language-select');
    if (languageSelect) {
        languageSelect.addEventListener('change', event => changeLanguage(event.target.value));
    }
}

// ================= PAGE LOAD =================

window.onload = async function () {
    // apply language first so placeholders etc. are correct
    const lang = localStorage.getItem('lang') || 'en';
    applyTranslations(lang);

    checkLogin();
    await loadCart();
    attachIndexEventHandlers();

    // only initialize product/gallery if those containers exist on this page
    if (document.getElementById("product-container") || document.getElementById('orders-list')) {
        await loadProducts();
    }
    if (document.getElementById("image-gallery")) {
        displayGallery();
    }
    if (document.getElementById('orders-list')) {
        await loadUserOrders();
    }
};

// list every image file present in the frontend/images subfolders
const allImagePaths = [
    "images/veg-pickles/tomato-pickel.jpg",
    "images/veg-pickles/tamarind-pickel.jpg",
    "images/veg-pickles/red-chilli.jpg",
    "images/veg-pickles/mango-turumu-pickel.jpg",
    "images/veg-pickles/mango-avakaya.jpg",
    "images/veg-pickles/lemon-pickel.jpg",
    "images/veg-pickles/gongura.jpg",
    "images/veg-pickles/gongura-pandumirchi.jpg",
    "images/veg-pickles/amla.jpg",
    "images/veg-pickles/allam-bellam-pickel.jpg",
    "images/snacks/vam-pusa.jpg",
    "images/snacks/star-murukulu.jpg",
    "images/snacks/sanna-karappusa.jpg",
    "images/snacks/ribbon-pakoda.jpg",
    "images/snacks/murukulu.jpg",
    "images/snacks/masala-mixture.jpg",
    "images/snacks/dalmoti.jpg",
    "images/snacks/chakodi.jpg",
    "images/snacks/boondi.jpg",
    "images/snacks/bellam-gavvalu.jpg",
    "images/nonveg-pickles/prawn-gongura-pickel.jpg",
    "images/nonveg-pickles/mutton-pickel.jpg",
    "images/nonveg-pickles/methalu-pickel.jpg",
    "images/nonveg-pickles/korameenu.jpg",
    "images/nonveg-pickles/chicken-pickel.jpg",
    "images/nonveg-pickles/boneless-chincken-pickel.jpg",
    "images/nonveg-pickles/gongura-chicken.jpg",
    "images/laddus/urad-laddu.jpg",
    "images/laddus/til-laddu.jpg",
    "images/laddus/ragi-laddu.jpg",
    "images/laddus/puffed-rice-laddu.jpg",
    "images/laddus/peanut -laddu.jpg",
    "images/laddus/millets-laddu.jpg",
    "images/laddus/groundnut-laddu.jpg",
    "images/laddus/boondi-laddu.jpg",
    "images/laddus/peanut -laddu.jpg",
    "images/chikkis/special-cashew-chikki.jpg",
    "images/chikkis/sesame-chikki.jpg",
    "images/chikkis/peanut-chikki.jpg",
    "images/chikkis/flaxseed-chikki.jpg",
    "images/chikkis/cashew-chikki.jpg",
    "images/chikkis/boondi-chikki.jpg",
    "images/powders/spl-idly-karam.jpg",
    "images/powders/pudina-karam.jpg",
    "images/powders/palli-karam.jpg",
    "images/powders/nuvvula-karam.jpg",
    "images/powders/munagaku-podi.jpg",
    "images/powders/kottimeera-karam.jpg",
    "images/powders/karivepaku-podi.jpg",
    "images/powders/kandi-podi.jpg",
    "images/powders/kakarakaya-podi.jpg",
    "images/powders/aviseginjalu-podi.jpg",
    "images/others/ulavacharu.jpg",
    "images/others/pootharekulu.jpg",
    "images/others/mango-jelly.jpg",
    "images/others/honey.jpg",
    "images/others/buffalo-ghee.jpg"
];

// ================= IMAGE GALLERY GENERATOR =================

function displayGallery() {
    const gallery = document.getElementById("image-gallery");
    if (!gallery) return;

    gallery.innerHTML = "<h2>All Images</h2>";

    // group images by top-level folder name
    const categories = {};
    const known = [
        "snacks","chikkis","laddus","veg-pickles",
        "nonveg-pickles","powders","ghee","jelly","pootharekulu","others"
    ];
    known.forEach(cat => categories[cat] = []);

    allImagePaths.forEach(path => {
        const parts = path.split("/");
        const folder = parts[1] || "others";
        if (!categories[folder]) {
            categories[folder] = [];
        }
        categories[folder].push(path);
    });

    Object.keys(categories).forEach(folder => {
        const section = document.createElement("div");
        section.className = "gallery-section";

        const title = document.createElement("h3");
        title.textContent = folder
            .split("-")
            .map(s => s.charAt(0).toUpperCase() + s.slice(1))
            .join(" ");
        section.appendChild(title);

        if (categories[folder].length === 0) {
            const note = document.createElement("p");
            note.textContent = "No images available";
            section.appendChild(note);
        } else {
            const container = document.createElement("div");
            container.className = "gallery-container";
            categories[folder].forEach(path => {
                const img = document.createElement("img");
                img.src = path;
                img.alt = path.split("/").pop();
                img.onerror = function() {
                    this.onerror = null;
                    this.src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVQIW2NgYGD4DwABAgEAjGRfLwAAAABJRU5ErkJggg==';
                };
                container.appendChild(img);
            });
            section.appendChild(container);
        }

        gallery.appendChild(section);
    });
}

