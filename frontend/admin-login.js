// Admin page reuses the normal login endpoint – the JSON response already
// includes `isAdmin` and the user token.  This avoids any oddities with
// two routers mounted on `/api/admin`.
document.getElementById('admin-login-btn').addEventListener('click', async () => {
    const email = document.getElementById('admin-email').value.trim();
    const password = document.getElementById('admin-password').value;

    if (!email || !password) {
        alert('Enter email and password');
        return;
    }

    console.log('[ADMIN-LOGIN] Attempting login with email:', email);

    try {
        // determine base URL - if the page was opened via file:// the relative
            // fetch will fail, so fallback to localhost:5000 which is where the
            // server runs.  This makes it easier during development when clicking
            // the HTML file directly.
    const base = window.location.origin && window.location.origin !== 'null'
        ? window.location.origin
        : 'http://localhost:5000';
    const res = await fetch(base + '/api/users/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });

        console.log('[ADMIN-LOGIN] Response status:', res.status);

        const data = await res.json();
        console.log('[ADMIN-LOGIN] Response data:', data);

        if (!res.ok) {
            console.error('[ADMIN-LOGIN] Login failed:', data.message);
            alert(data.message || 'Login failed');
            return;
        }

        if (!data.isAdmin) {
            console.error('[ADMIN-LOGIN] Not an admin account');
            alert('Not an admin account');
            return;
        }

        console.log('[ADMIN-LOGIN] Login successful, storing data');
        // store token + user and redirect
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data));
        localStorage.setItem('loggedIn', 'true');

        console.log('[ADMIN-LOGIN] Redirecting to admin.html');
        window.location.href = 'admin.html';
    } catch (e) {
        console.error('[ADMIN-LOGIN] Network/Parse error:', e);
        // common cause is opening the page directly (file://) or server down
        alert('Login error: ' + e.message + '\nMake sure the backend is running and you opened this page via http://localhost:5000/admin-login.html');
    }
});