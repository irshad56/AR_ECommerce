if (window.location.protocol === 'file:') {
    alert('Admin dashboard must be accessed via http://localhost:5000/admin.html - please start the backend and open it through the server.');
}
// determine API base (handle file:// pages)
const API_BASE = window.location.origin && window.location.origin !== 'null'
    ? window.location.origin
    : 'http://localhost:5000';

// load orders for admin
async function loadAdminOrders() {
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login as admin.');
        window.location.href = 'login.html';
        return;
    }
    try {
        const res = await fetch(API_BASE + '/api/admin/orders', {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (!res.ok) {
            const msg = await res.text().catch(()=>res.statusText);
            throw new Error('failed: ' + msg);
        }
        const orders = await res.json();
        const tbody = document.querySelector('#orders-table tbody');
        tbody.innerHTML = '';
        orders.forEach(o => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${o._id}</td><td>${o.user?.name || ''} (${o.user?.email||''})</td><td>₹${o.totalPrice}</td>`;
            const statusTd = document.createElement('td');
            const select = document.createElement('select');
            ['pending','processing','shipped','delivered','cancelled'].forEach(s => {
                const opt = document.createElement('option');
                opt.value = s;
                opt.textContent = s;
                if (o.status === s) opt.selected = true;
                select.appendChild(opt);
            });
            statusTd.appendChild(select);
            tr.appendChild(statusTd);
            const actionTd = document.createElement('td');
            const btn = document.createElement('button');
            btn.textContent = 'Update';
            btn.onclick = async () => {
                const newStatus = select.value;
                try {
                    const r = await fetch(API_BASE + `/api/admin/orders/${o._id}/status`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                        body: JSON.stringify({ status: newStatus })
                    });
                    if (!r.ok) throw new Error('Failed to update order status');
                    alert('Status updated');
                    loadAdminOrders();
                } catch (e) {
                    console.error('[ORDER-UPDATE]', e);
                    alert('Failed to update status: ' + e.message);
                }
            };
            actionTd.appendChild(btn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
        alert('Could not load admin orders');
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('loggedIn');
    window.location.href = 'admin-login.html';
}

function checkLogin() {
    const token = localStorage.getItem('token');
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    if (!token || !user.isAdmin) {
        alert('You must be logged in as admin to access this page');
        window.location.href = 'admin-login.html';
    }
}

window.addEventListener('DOMContentLoaded', () => {
    checkLogin();
    loadAdminOrders();
    loadAdminProducts();
});

// load products for admin management
async function loadAdminProducts() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(API_BASE + '/api/admin/products', {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (!res.ok) {
            const msg = await res.text().catch(()=>res.statusText);
            throw new Error('failed products: ' + msg);
        }
        const products = await res.json();
        const tbody = document.querySelector('#products-table tbody');
        tbody.innerHTML = '';
        products.forEach(p => {
            const tr = document.createElement('tr');
            const priceCell = document.createElement('td');
            // show single price or editable textarea for prices object
            if (p.prices && Object.keys(p.prices).length > 0) {
                const txt = document.createElement('textarea');
                txt.value = JSON.stringify(p.prices);
                txt.rows = 3;
                txt.style.width = '200px';
                priceCell.appendChild(txt);
            } else {
                const inp = document.createElement('input');
                inp.type = 'number';
                inp.value = p.price || 0;
                priceCell.appendChild(inp);
            }

            tr.innerHTML = `<td>${p._id}</td><td>${p.name}</td><td>${p.category}</td>`;
            tr.appendChild(priceCell);
            const actionTd = document.createElement('td');
            const btn = document.createElement('button');
            btn.textContent = 'Save';
            btn.onclick = async () => {
                // determine new price/prices value
                let body;
                const area = priceCell.querySelector('textarea');
                const inp = priceCell.querySelector('input');
                if (area) {
                    try {
                        body = { prices: JSON.parse(area.value) };
                    } catch (e) {
                        alert('Invalid JSON for prices');
                        return;
                    }
                } else if (inp) {
                    body = { price: Number(inp.value) };
                }
                try {
                    const r = await fetch(API_BASE + `/api/admin/products/${p._id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                        body: JSON.stringify(body)
                    });
                    if (!r.ok) throw new Error('update failed');
                    alert('Product updated');
                    loadAdminProducts();
                } catch (e) {
                    console.error('[PRODUCT-UPDATE]', e);
                    alert('Failed to update product: ' + e.message);
                }
            };
            actionTd.appendChild(btn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
    } catch (e) {
        console.error(e);
    }
}