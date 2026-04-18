// static fallback list; will be replaced by backend data if available
let products = [

/* ================= SNACKS ================= */

{ id:1, name:"Boondi", category:"Snacks", image:"images/snacks/boondi.jpg",

  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:2, name:"Chakodi", category:"Snacks", image:"images/snacks/chakodi.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:3, name:"Sanna Karappusa", category:"Snacks", image:"images/snacks/sanna-karappusa.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:4, name:"Bellam Gavvalu", category:"Snacks", image:"images/snacks/bellam-gavvalu.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},


{ id:5, name:"Vam Pusa", category:"Snacks", image:"images/snacks/vam-pusa.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:6, name:"Murukulu", category:"Snacks", image:"images/snacks/murukulu.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:7, name:"Star Murukulu", category:"Snacks", image:"images/snacks/star-murukulu.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},


{ id:8, name:"Dalmodi", category:"Snacks", image:"images/snacks/dalmoti.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:9, name:"Masala Mixture", category:"Snacks", image:"images/snacks/masala-mixture.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},


{ id:10, name:"Ribbon Pakoda", category:"Snacks", image:"images/snacks/ribbon-pakoda.jpg",
  prices:{"250g":100,"500g":200,"1kg":375}},

{ id:11, name:"Masala Cashew", category:"Snacks", image:"images/snacks/masala-mixture.jpg",
  prices:{"250g":350,"500g":700,"1kg":1350}},

/* ================= CHIKKIS ================= */

{ id:12, name:"Peanut Chikki", category:"Chikkis", image:"images/chikkis/peanut-chikki.jpg",
  prices:{"250g":150,"500g":300,"1kg":550}},


{ id:13, name:"Sesame Chikki", category:"Chikkis", image:"images/chikkis/sesame-chikki.jpg",
  prices:{"250g":150,"500g":300,"1kg":550}},


{ id:14, name:"Boondi Chikki", category:"Chikkis", image:"images/chikkis/boondi-chikki.jpg",
  prices:{"250g":150,"500g":300,"1kg":550}},


{ id:15, name:"Flaxseed Chikki", category:"Chikkis", image:"images/chikkis/flaxseed-chikki.jpg",
  prices:{"250g":200,"500g":400,"1kg":750}},

{ id:16, name:"Cashew Chikki", category:"Chikkis", image:"images/chikkis/cashew-chikki.jpg",
  prices:{"250g":250,"500g":500,"1kg":950}},

{ id:17, name:"Special Cashew Chikki", category:"Chikkis", image:"images/chikkis/special-cashew-chikki.jpg",
  prices:{"250g":300,"500g":600,"1kg":1150}},

/* ================= SPECIAL GHEE-JAGGERY LADDOOS ================= */

{ id:18, name:"Groundnut Thill Flaxseed Laddoo", category:"Special Laddus",
  image:"images/laddus/groundnut-laddu.jpg", prices:{"250g":250}},


{ id:19, name:"Urad Dal Laddoo (Sunnundalu)", category:"Special Laddus",
  image:"images/laddus/urad-laddu.jpg", prices:{"250g":300}},


{ id:20, name:"Ragi Dry Fruits Laddoo", category:"Special Laddus",
  image:"images/laddus/ragi-laddu.jpg", prices:{"250g":200}},


{ id:21, name:"Millets Dry Fruits Laddoo", category:"Special Laddus",
  image:"images/laddus/millets-laddu.jpg", prices:{"250g":350}},

/* ================= REGULAR LADDOOS ================= */

{ id:22, name:"Peanut Laddoo", category:"Laddus",
  image:"images/laddus/peanut -laddu.jpg", prices:{"200g":100}},




{ id:23, name:"Puffed Rice Laddoo", category:"Laddus",
  image:"images/laddus/puffed-rice-laddu.jpg", prices:{"200g":70}},


{ id:24, name:"Boondi Laddoo", category:"Laddus",
  image:"images/laddus/boondi-laddu.jpg", prices:{"200g":100}},


{ id:25, name:"Thill/Sesame Laddoo", category:"Laddus",
  image:"images/laddus/til-laddu.jpg", prices:{"200g":125}},


/* ================= POOTHAREKULU ================= */

{ id:26, name:"Dry Fruits Pootharekulu", category:"Pootarekulu",
  image:"images/others/pootharekulu.jpg", prices:{"5pcs":125}},



/* ================= JELLY ================= */

{ id:27, name:"Mango Jelly", category:"Jelly",
  image:"images/others/mango-jelly.jpg", prices:{"250g":100}},



/* ================= POWDERS ================= */

{ id:28, name:"Kandi Podi (Toor Dal)", category:"Powders",
  image:"images/powders/kandi-podi.jpg", prices:{"100g":80}},


{ id:29, name:"Kakarakaya Podi", category:"Powders",
  image:"images/powders/kakarakaya-podi.jpg", prices:{"100g":80}},


{ id:30, name:"Aviseginjalu Podi", category:"Powders",
  image:"images/powders/aviseginjalu-podi.jpg", prices:{"100g":80}},


{ id:31, name:"Munagaku Podi", category:"Powders",
  image:"images/powders/munagaku-podi.jpg", prices:{"100g":80}},


{ id:32, name:"Karivepaku Podi", category:"Powders",
  image:"images/powders/karivepaku-podi.jpg", prices:{"100g":80}},


{ id:33, name:"Palli Karam", category:"Powders",
  image:"images/powders/palli-karam.jpg", prices:{"100g":80}},


{ id:34, name:"Nuvvula Karam", category:"Powders",
  image:"images/powders/nuvvula-karam.jpg", prices:{"100g":80}},


{ id:35, name:"Kottimeera Karam", category:"Powders",
  image:"images/powders/kottimeera-karam.jpg", prices:{"100g":80}},


{ id:36, name:"Spl Idly Karam", category:"Powders",
  image:"images/powders/spl-idly-karam.jpg", prices:{"100g":80}},


{ id:37, name:"Pudina Karam", category:"Powders",
  image:"images/powders/pudina-karam.jpg", prices:{"100g":80}},


/* ================= GHEE / HONEY ================= */

{ id:38, name:"Buffalo Ghee", category:"Ghee",
  image:"images/others/buffalo-ghee.jpg", prices:{"250g":250,"500g":500,"1kg":950}},


{ id:39, name:"Honey", category:"Ghee",
  image:"images/others/honey.jpg", prices:{"250g":250,"500g":499}},


{ id:40, name:"Ulavacharu", category:"Ghee",
  image:"images/others/ulavacharu.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

/* ================= VEG PICKLES ================= */

{ id:41, name:"Mango Avakaya", category:"Veg Pickles",
  image:"images/veg-pickles/mango-avakaya.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:42, name:"Tomato Pickle", category:"Veg Pickles",
  image:"images/veg-pickles/tomato-pickel.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:43, name:"Red Chilli Pickle", category:"Veg Pickles",
  image:"images/veg-pickles/red-chilli.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:44, name:"Gongura Pickle", category:"Veg Pickles",
  image:"images/veg-pickles/gongura.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:45, name:"Amla Pickle", category:"Veg Pickles",
  image:"images/veg-pickles/amla.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:46, name:"Allam Bellam", category:"Veg Pickles",
  image:"images/veg-pickles/allam-bellam-pickel.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:47, name:"Lemon Pickle", category:"Veg Pickles",
  image:"images/veg-pickles/lemon-pickel.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:48, name:"Mango Turumu", category:"Veg Pickles",
  image:"images/veg-pickles/mango-turumu-pickel.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

{ id:49, name:"Tamarind Pickle", category:"Veg Pickles",
  image:"images/veg-pickles/tamarind-pickel.jpg", prices:{"250g":150,"500g":300,"1kg":550}},

/* ================= NON-VEG PICKLES ================= */

{ id:50, name:"Chicken Pickle", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/chicken-pickel.jpg", prices:{"250g":250,"500g":500,"1kg":1000}},

{ id:51, name:"Chicken Gongura", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/gongura-chicken.jpg", prices:{"250g":250,"500g":500,"1kg":1000}},

{ id:52, name:"Boneless Chicken Pickle", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/boneless-chincken-pickel.jpg", prices:{"250g":300,"500g":600,"1kg":1200}},

{ id:53, name:"Prawns Pickle", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/prawn-gongura-pickel.jpg", prices:{"250g":400,"500g":800,"1kg":1550}},

{ id:54, name:"Prawn Gongura", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/prawn-gongura-pickel.jpg", prices:{"250g":400,"500g":800,"1kg":1550}},

{ id:55, name:"Mutton Pickle", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/mutton-pickel.jpg", prices:{"250g":450,"500g":900,"1kg":1750}},

{ id:56, name:"Methalu Pickle", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/methalu-pickel.jpg", prices:{"250g":250,"500g":500,"1kg":1000}},

{ id:57, name:"Korameenu Pickle", category:"Non-Veg Pickles",
  image:"images/nonveg-pickles/korameenu.jpg", prices:{"250g":400,"500g":800,"1kg":1550}}
];

// ================= INTERNATIONALIZATION / MULTI-LANGUAGE =================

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

        container.innerHTML += `
            <div class="product-card">
                <img class="product-image" src="${product.image}"
                     alt="${product.name}">
                <h3>${product.name}</h3>

                <select id="price-${product.id}">
                    ${priceOptions}
                </select>

                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    Add to Cart
                </button>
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
        const apiUrl = `http://${window.location.hostname}:5000/api/cart`;
        const res = await fetch(apiUrl, {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (res.ok) {
            const saved = await res.json();
            // transform items from backend shape to front-end shape
            cart = saved.items.map(i => ({
                id: i.product, // will map when products load
                price: i.price || 0,
                quantity: i.quantity,
                option: '',
                name: ''
            }));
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
        const apiUrl = `http://${window.location.hostname}:5000/api/cart`;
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



// ================= ADD TO CART =================

function addToCart(productId) {

    const product = products.find(p => p.id === productId);
    if (!product) return;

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
            const p = products.find(p => p.id === item.id);
            if (p) item.name = p.name;
            if (!item.price && p && p.prices) {
                // default to first price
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

    const user = JSON.parse(localStorage.getItem("user")) || {};

    let message = "Hello RK Andhra Ruchulu,\n\n";
    message += "=== CUSTOMER DETAILS ===\n";
    message += `Name: ${user.name || "Guest"}\n`;
    message += `Phone: ${user.phone || "Not provided"}\n`;
    message += `Location: ${user.location || "Not provided"}\n\n`;
    message += "=== ORDER DETAILS ===\n\n";

    cart.forEach(item => {
        message += `${item.name} (${item.option}) x ${item.quantity} = ₹${item.price * item.quantity}\n`;
    });

    const total = cart.reduce((sum, item) =>
        sum + item.price * item.quantity, 0);

    message += `\nTotal Amount: ₹${total}`;

    const phoneNumber = "919676914819";

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank");
}

// ================= ONLINE PAYMENT / API ORDER =================

// Store current order data for payment
let pendingOrderData = null;

async function loadRazorpayScript() {
    if (window.Razorpay) return true;

    const existingScript = document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]');
    if (existingScript) {
        if (window.Razorpay) return true;
        const readyState = existingScript.readyState;
        if (readyState === 'complete' || readyState === 'loaded') return true;

        return new Promise(resolve => {
            existingScript.addEventListener('load', () => resolve(true));
            existingScript.addEventListener('error', () => resolve(false));
        });
    }

    return new Promise(resolve => {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.async = true;
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
    });
}

async function payOnline() {
    if (cart.length === 0) {
        alert('Cart is empty!');
        return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login to place an order.');
        return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded || !window.Razorpay) {
        alert('Razorpay SDK is not loaded. Please check your internet connection.');
        return;
    }

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

    try {
        const orderBody = {
            items: cart.map(item => ({
                product: item.id,
                quantity: item.quantity,
                price: item.price
            })),
            shippingAddress: {
                address: '',
                city: '',
                postalCode: '',
                country: 'India'
            }
        };

        const createOrderResponse = await fetch('http://localhost:5000/api/orders', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(orderBody)
        });
        if (!createOrderResponse.ok) {
            const errorText = await createOrderResponse.text();
            throw new Error(errorText || 'Unable to create order');
        }
        const createdOrder = await createOrderResponse.json();

        const paymentResponse = await fetch('http://localhost:5000/api/payment/create-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ orderId: createdOrder._id })
        });
        if (!paymentResponse.ok) {
            const errorText = await paymentResponse.text();
            throw new Error(errorText || 'Unable to initialize payment');
        }
        const paymentData = await paymentResponse.json();

        const options = {
            key: paymentData.key,
            amount: paymentData.amount,
            currency: paymentData.currency,
            name: 'RK Andhra Ruchulu',
            description: 'Food Order Payment',
            order_id: paymentData.id,
            handler: async function (response) {
                const verifyResponse = await fetch('http://localhost:5000/api/payment/verify-payment', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({
                        orderId: createdOrder._id,
                        razorpay_order_id: response.razorpay_order_id,
                        razorpay_payment_id: response.razorpay_payment_id,
                        razorpay_signature: response.razorpay_signature
                    })
                });
                const verifyData = await verifyResponse.json();

                if (verifyResponse.ok && verifyData.success) {
                    localStorage.removeItem('cart');
                    alert('Payment successful! Your order is being processed.');
                    window.location.href = 'success.html';
                } else {
                    alert('Payment verification failed. Please contact support.');
                }
            },
            prefill: {
                name: localStorage.getItem('userName') || '',
                email: localStorage.getItem('userEmail') || ''
            },
            theme: {
                color: '#ff6600'
            }
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
    } catch (error) {
        console.error('Razorpay payment error:', error);
        alert(error.message || 'Payment failed. Please try again.');
    }
}

function showPaymentModal(amount) {
    // Update payment amount display
    document.getElementById('payment-amount').textContent = '₹' + amount;

    // Generate QR code for UPI payment
    generateUPIQRCode(amount);

    // Show modal
    document.getElementById('payment-modal').style.display = 'block';

    pendingOrderData = {
        amount: amount,
        items: cart.map(item => ({
            product: item.id,
            quantity: item.quantity,
            price: item.price
        }))
    };
}

function closePaymentModal() {
    document.getElementById('payment-modal').style.display = 'none';
    pendingOrderData = null;
}

function generateUPIQRCode(amount) {
    const qrContainer = document.getElementById('qr-code-container');
    if (!qrContainer) return;
    qrContainer.innerHTML = ''; // Clear previous QR code

    // UPI payment string format: upi://pay?pa=UPI_ID&pn=NAME&am=AMOUNT
    const upiId = 'pavannadiu320@okhdfcbank';
    const payeeName = 'AndhraRuchulu';
    const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}&tn=Order%20Payment`;

    if (typeof QRCode !== 'undefined') {
        new QRCode(qrContainer, {
            text: upiString,
            width: 230,
            height: 230,
            colorDark: '#000000',
            colorLight: '#ffffff',
            correctLevel: QRCode.CorrectLevel.H
        });
    } else {
        const qrImage = document.createElement('img');
        qrImage.alt = 'UPI QR Code';
        qrImage.src = `https://chart.googleapis.com/chart?chs=230x230&cht=qr&chl=${encodeURIComponent(upiString)}`;
        qrImage.style.maxWidth = '100%';
        qrImage.style.height = 'auto';
        qrImage.onerror = () => {
            qrContainer.innerHTML = `<p style="color:#333;padding:10px;">Scan this UPI ID in your phone app:<br><strong>${upiId}</strong></p>`;
        };
        qrContainer.appendChild(qrImage);
    }
}

function copyUPIId(event) {
    const upiId = document.getElementById('upi-id-text').textContent;
    
    navigator.clipboard.writeText(upiId).then(() => {
        const btn = event.target;
        const originalText = btn.textContent;
        btn.textContent = '✅ Copied!';
        
        setTimeout(() => {
            btn.textContent = originalText;
        }, 2000);
    }).catch(err => {
        alert('Failed to copy. Please try again.');
    });
}

function openUPIApp(appName) {
    const upiId = 'pavannadiu320@okhdfcbank';
    const amount = pendingOrderData ? pendingOrderData.amount : 0;
    const payeeName = 'AndhraRuchulu';

    // Create UPI URL
    const upiString = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}&tn=Order%20Payment`;

    let appUrl = upiString;

    // Modify URL based on app selected
    switch(appName) {
        case 'googlepay':
            appUrl = `googlepay://upi/pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}&tr=OrderPayment`;
            break;
        case 'phonepe':
            appUrl = `phonepe://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}`;
            break;
        case 'paytm':
            appUrl = `paytmqr://payment?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}`;
            break;
        case 'bhim':
            appUrl = `bhimupi://pay?pa=${upiId}&pn=${encodeURIComponent(payeeName)}&am=${amount}`;
            break;
    }

    // Try to open the app
    if (window.location.href = appUrl) {
        // If app is not installed, show generic UPI string
        setTimeout(() => {
            if (!document.hidden) {
                alert('Please complete your payment of ₹' + pendingOrderData.amount + ' using the UPI app and then click "Payment Completed" to confirm your order.');
            }
        }, 100);
    }
}

// Function to be called after successful payment
async function confirmPaymentAndOrder() {
    if (!pendingOrderData) {
        alert('Payment data not found. Please try again.');
        return;
    }

    const token = localStorage.getItem('token');
    if (!token) {
        alert('Session expired. Please login again.');
        return;
    }

    try {
        // Create the order
        const apiUrl = `http://${window.location.hostname}:5000/api/orders`;
        const res = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Authorization: 'Bearer ' + token
            },
            body: JSON.stringify({ items: pendingOrderData.items })
        });

        if (res.ok) {
            const order = await res.json();
            
            // Clear cart
            cart = [];
            updateCart();

            // Close payment modal
            closePaymentModal();

            // Show success message
            alert('✅ Payment successful! Your order has been placed.\n\nOrder ID: ' + order._id + '\nAmount: ₹' + pendingOrderData.amount + '\n\nWe will contact you soon to confirm delivery details.');

            // Optionally redirect or reload
            window.location.href = 'index.html';
        } else {
            const err = await res.json();
            alert('Failed to place order: ' + err.message);
        }
    } catch (e) {
        console.error('Order error:', e);
        alert('An error occurred while placing order: ' + e.message);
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

    const payOnlineBtn = document.getElementById('pay-online-btn');
    if (payOnlineBtn) {
        payOnlineBtn.addEventListener('click', payOnline);
    }

    const paymentCloseBtn = document.getElementById('payment-close-btn');
    if (paymentCloseBtn) {
        paymentCloseBtn.addEventListener('click', closePaymentModal);
    }

    const copyUpiBtn = document.getElementById('copy-upi-btn');
    if (copyUpiBtn) {
        copyUpiBtn.addEventListener('click', copyUPIId);
    }

    const upiAppButtons = document.querySelectorAll('.upi-app-btn');
    upiAppButtons.forEach(button => {
        button.addEventListener('click', () => {
            openUPIApp(button.dataset.app);
        });
    });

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
            const productId = parseInt(button.dataset.productId, 10);
            if (!isNaN(productId)) addToCart(productId);
        });
    }

    const cartItems = document.getElementById('cart-items');
    if (cartItems) {
        cartItems.addEventListener('click', event => {
            const qtyButton = event.target.closest('.change-qty-btn');
            if (qtyButton) {
                const listItem = qtyButton.closest('.cart-item');
                if (!listItem) return;
                const productId = parseInt(listItem.dataset.productId, 10);
                const option = decodeURIComponent(listItem.dataset.option || '');
                const change = parseInt(qtyButton.dataset.change, 10);
                if (!isNaN(productId) && !isNaN(change)) {
                    changeQty(productId, option, change);
                }
                return;
            }

            const removeButton = event.target.closest('.remove-item-btn');
            if (removeButton) {
                const listItem = removeButton.closest('.cart-item');
                if (!listItem) return;
                const productId = parseInt(listItem.dataset.productId, 10);
                const option = decodeURIComponent(listItem.dataset.option || '');
                if (!isNaN(productId)) {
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

window.onload = function () {
    // apply language first so placeholders etc. are correct
    const lang = localStorage.getItem('lang') || 'en';
    applyTranslations(lang);

    checkLogin();
    attachIndexEventHandlers();

    // only initialize product/gallery if those containers exist on this page
    if (document.getElementById("product-container")) {
        displayProducts(products);
    }
    if (document.getElementById("image-gallery")) {
        displayGallery();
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

