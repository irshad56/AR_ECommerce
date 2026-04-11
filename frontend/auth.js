// ================= REGISTER =================

async function register() {
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const phone = document.getElementById("reg-phone").value.trim();
    const location = document.getElementById("reg-location").value.trim();
    const password = document.getElementById("reg-password").value.trim();

    if (!name || !email || !password) {
        alert(typeof t === 'function' ? t('fillAllFields') : "Please fill all fields");
        return;
    }

    if (password.length < 6) {
        alert("Password must be at least 6 characters long");
        return;
    }

    try {
        const host = window.location.hostname || 'localhost';
        const apiUrl = `http://${host}:5000/api/users/register`;
        const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, phone, location, password })
        });
        if (res.ok) {
            const data = await res.json();
            alert(typeof t === 'function' ? t('regSuccess') : "Registration Successful! You can now login.");
            window.location.href = "login.html";
        } else {
            const err = await res.json();
            alert(err.message || 'Registration failed');
        }
    } catch (e) {
        console.error('Registration error:', e);
        alert('Registration error: ' + e.message);
    }
}


// ================= LOGIN =================

async function login() {
    const identifier = document.getElementById("login-identifier").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (!identifier || !password) {
        alert("Please enter both email/phone and password");
        return;
    }

    try {
        const host = window.location.hostname || 'localhost';
        const apiUrl = `http://${host}:5000/api/users/login`;
        
        console.log('Attempting login with URL:', apiUrl);
        
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ identifier, password })
        });

        const data = await response.json();
        console.log('Login response status:', response.status);
        console.log('Login response data:', data);

        if (response.ok && data.token) {
            localStorage.setItem("token", data.token);
            localStorage.setItem("userName", data.name);
            localStorage.setItem("userEmail", data.email);
            localStorage.setItem("isAdmin", data.isAdmin);
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("user", JSON.stringify({
                name: data.name,
                email: data.email,
                isAdmin: data.isAdmin
            }));

            alert("Login Successful!");
            window.location.href = data.isAdmin ? "admin.html" : "index.html";
        } else {
            console.error("Login failed:", data.message || "Unknown error");
            alert(data.message || "Login failed. Please check your credentials.");
        }
    } catch (error) {
        console.error("Login error:", error);
        alert("Login error: " + error.message + "\n\nMake sure the backend server is running on http://" + window.location.hostname + ":5000");
    }
}


// ================= FORGOT / RESET =================

async function forgotPassword() {
    const identifier = document.getElementById('forgot-identifier').value.trim();
    if (!identifier) { 
        alert('Please enter your email or phone number'); 
        return; 
    }
    try {
        const apiUrl = `http://${window.location.hostname}:5000/api/users/forgot-password`;
        const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ identifier })
        });
        
        if (!res.ok) {
            const err = await res.json();
            alert('Error: ' + (err.message || 'Failed to send reset token'));
            return;
        }
        
        const data = await res.json();
        alert(data.message || 'If account exists, reset link has been sent');
        if (data.token) {
            // show token in development mode
            alert('📌 Reset Token (Development Mode): ' + data.token + '\n\nUse this to reset your password.');
        }
    } catch (e) {
        console.error('Forgot password error:', e);
        alert('Connection error: Unable to process your request. Please try again.');
    }
}

async function resetPassword() {
    const token = document.getElementById('reset-token').value.trim();
    const password = document.getElementById('reset-password').value;
    if (!token || !password) { alert('Token and new password required'); return; }
    try {
        const apiUrl = `http://${window.location.hostname}:5000/api/users/reset-password`;
        const res = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ token, password })
        });
        const data = await res.json();
        if (res.ok) {
            alert(data.message || 'Password reset');
            window.location.href = 'login.html';
        } else {
            alert(data.message || 'Reset failed');
        }
    } catch (e) {
        console.error(e);
        alert('Error resetting password');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loginBtn = document.getElementById('login-button');
    if (loginBtn) loginBtn.addEventListener('click', login);

    const registerBtn = document.getElementById('register-button');
    if (registerBtn) registerBtn.addEventListener('click', register);

    const forgotBtn = document.getElementById('forgot-button');
    if (forgotBtn) forgotBtn.addEventListener('click', forgotPassword);

    const resetBtn = document.getElementById('reset-button');
    if (resetBtn) resetBtn.addEventListener('click', resetPassword);
});