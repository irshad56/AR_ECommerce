if (window.location.protocol === 'file:') {
    alert('Admin dashboard must be accessed via http://localhost:5000/admin.html - please start the backend and open it through the server.');
}

// determine API base (handle file:// pages)
const API_BASE = window.location.origin && window.location.origin !== 'null'
    ? window.location.origin
    : 'http://localhost:5000';

function updateSummaryCards(orders = null, products = null) {
    if (orders !== null) {
        document.getElementById('summary-orders').textContent = orders.length;
        document.getElementById('summary-paid').textContent = orders.filter(o => o.paymentStatus === 'completed').length;
        document.getElementById('summary-unpaid').textContent = orders.filter(o => o.paymentStatus !== 'completed').length;
    }
    if (products !== null) {
        document.getElementById('summary-products').textContent = products.length;
    }
}

// load orders for admin
async function loadAdminOrders() {
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login as admin.');
        window.location.href = 'admin-login.html';
        return;
    }

    try {
        const res = await fetch(API_BASE + '/api/admin/orders', {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (!res.ok) {
            const msg = await res.text().catch(() => res.statusText);
            throw new Error('failed: ' + msg);
        }
        const orders = await res.json();
        const tbody = document.querySelector('#orders-table tbody');
        tbody.innerHTML = '';

        orders.forEach(o => {
            const tr = document.createElement('tr');
            tr.innerHTML = `<td>${o._id}</td><td>${o.user?.name || ''} <br><small>${o.user?.email || ''}</small></td><td>₹${o.totalPrice}</td>`;

            const paymentTd = document.createElement('td');
            paymentTd.textContent = o.paymentStatus || 'unpaid';
            tr.appendChild(paymentTd);

            const statusTd = document.createElement('td');
            const select = document.createElement('select');
            ['pending', 'processing', 'shipped', 'delivered', 'cancelled'].forEach(s => {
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
            btn.classList.add('auth-btn');
            btn.onclick = async () => {
                const newStatus = select.value;
                try {
                    const r = await fetch(API_BASE + `/api/admin/orders/${o._id}/status`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                        body: JSON.stringify({ status: newStatus })
                    });
                    if (!r.ok) {
                        const body = await r.json().catch(() => null);
                        throw new Error(body?.message || 'Failed to update order status');
                    }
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

        updateSummaryCards(orders, []);
    } catch (e) {
        console.error(e);
        alert('Could not load admin orders');
    }
}

async function loadAdminProducts() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(API_BASE + '/api/admin/products', {
            headers: { Authorization: 'Bearer ' + token }
        });
        if (!res.ok) {
            const msg = await res.text().catch(() => res.statusText);
            throw new Error('failed products: ' + msg);
        }
        const products = await res.json();
        const tbody = document.querySelector('#products-table tbody');
        tbody.innerHTML = '';

        products.forEach(p => {
            const tr = document.createElement('tr');
            const imageTd = document.createElement('td');
            const thumb = document.createElement('img');
            thumb.src = p.image || 'https://via.placeholder.com/80?text=No+Image';
            thumb.alt = p.name;
            thumb.className = 'product-thumb';
            imageTd.appendChild(thumb);

            const nameTd = document.createElement('td');
            nameTd.innerHTML = `<strong>${p.name}</strong><br><small>${p.description || ''}</small>`;

            const categoryTd = document.createElement('td');
            categoryTd.textContent = p.category;

            const priceTd = document.createElement('td');
            if (p.prices && Object.keys(p.prices).length > 0) {
                const txt = document.createElement('textarea');
                txt.value = JSON.stringify(p.prices, null, 0);
                txt.rows = 3;
                txt.style.width = '220px';
                priceTd.appendChild(txt);
            } else {
                const inp = document.createElement('input');
                inp.type = 'number';
                inp.value = p.price || 0;
                inp.style.width = '120px';
                priceTd.appendChild(inp);
            }

            const qtyTd = document.createElement('td');
            const qtyInput = document.createElement('input');
            qtyInput.type = 'number';
            qtyInput.min = '0';
            qtyInput.value = p.quantity != null ? p.quantity : 0;
            qtyInput.style.width = '90px';
            qtyTd.appendChild(qtyInput);

            tr.appendChild(document.createElement('td')).textContent = p._id;
            tr.appendChild(imageTd);
            tr.appendChild(nameTd);
            tr.appendChild(categoryTd);
            tr.appendChild(priceTd);
            tr.appendChild(qtyTd);

            const actionTd = document.createElement('td');
            const saveBtn = document.createElement('button');
            saveBtn.textContent = 'Save';
            saveBtn.classList.add('auth-btn');
            saveBtn.onclick = async () => {
                let body = { quantity: Number(qtyInput.value) };
                const area = priceTd.querySelector('textarea');
                const inp = priceTd.querySelector('input');
                if (area) {
                    try {
                        body.prices = JSON.parse(area.value);
                    } catch (err) {
                        alert('Invalid JSON for prices');
                        return;
                    }
                } else if (inp) {
                    body.price = Number(inp.value);
                }
                try {
                    const r = await fetch(API_BASE + `/api/admin/products/${p._id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                        body: JSON.stringify(body)
                    });
                    if (!r.ok) {
                        const body = await r.json().catch(() => null);
                        throw new Error(body?.message || 'Update failed');
                    }
                    alert('Product updated');
                    loadAdminProducts();
                } catch (e) {
                    console.error('[PRODUCT-UPDATE]', e);
                    alert('Failed to update product: ' + e.message);
                }
            };
            actionTd.appendChild(saveBtn);

            const deleteBtn = document.createElement('button');
            deleteBtn.textContent = 'Delete';
            deleteBtn.classList.add('secondary-btn');
            deleteBtn.onclick = async () => {
                if (!confirm(`Delete product ${p.name}?`)) return;
                try {
                    const r = await fetch(API_BASE + `/api/admin/products/${p._id}`, {
                        method: 'DELETE',
                        headers: { Authorization: 'Bearer ' + token }
                    });
                    if (!r.ok) {
                        const body = await r.json().catch(() => null);
                        throw new Error(body?.message || 'Delete failed');
                    }
                    alert('Product deleted');
                    loadAdminProducts();
                } catch (e) {
                    console.error('[PRODUCT-DELETE]', e);
                    alert('Failed to delete product: ' + e.message);
                }
            };
            actionTd.appendChild(deleteBtn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });

        updateSummaryCards(null, products);
    } catch (e) {
        console.error(e);
        alert('Failed to load products');
    }
}

async function createProduct(event) {
    event.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) {
        alert('Please login as admin.');
        window.location.href = 'admin-login.html';
        return;
    }

    const name = document.getElementById('new-product-name').value.trim();
    const category = document.getElementById('new-product-category').value.trim();
    const price = Number(document.getElementById('new-product-price').value);
    const quantity = Number(document.getElementById('new-product-quantity').value);
    const image = document.getElementById('new-product-image').value.trim();
    const description = document.getElementById('new-product-description').value.trim();

    if (!name || !category || Number.isNaN(price) || price < 0 || Number.isNaN(quantity) || quantity < 0) {
        alert('Please enter a valid name, category, price, and quantity.');
        return;
    }

    try {
        const r = await fetch(API_BASE + '/api/admin/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ name, category, price, quantity, image, description })
        });
        if (!r.ok) {
            const body = await r.json().catch(() => null);
            throw new Error(body?.message || 'Create failed');
        }
        alert('Product created');
        document.getElementById('add-product-form').reset();
        document.getElementById('new-product-preview').classList.add('hidden');
        loadAdminProducts();
    } catch (e) {
        console.error('[PRODUCT-CREATE]', e);
        alert('Failed to create product: ' + e.message);
    }
}

function updateNewProductPreview() {
    const url = document.getElementById('new-product-image').value.trim();
    const preview = document.getElementById('new-product-preview');
    if (!url) {
        preview.src = '';
        preview.classList.add('hidden');
        return;
    }
    preview.src = url;
    preview.onload = () => preview.classList.remove('hidden');
    preview.onerror = () => {
        preview.src = '';
        preview.classList.add('hidden');
    };
}

function cancelAddProduct() {
    const form = document.getElementById('add-product-form');
    form.classList.add('hidden');
    form.reset();
    const preview = document.getElementById('new-product-preview');
    preview.src = '';
    preview.classList.add('hidden');
}

function toggleAddProductForm() {
    const form = document.getElementById('add-product-form');
    form.classList.toggle('hidden');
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
    document.getElementById('logout-link').addEventListener('click', logout);
    document.getElementById('toggle-add-product').addEventListener('click', toggleAddProductForm);
    document.getElementById('cancel-add-product').addEventListener('click', cancelAddProduct);
    document.getElementById('new-product-image').addEventListener('input', updateNewProductPreview);
    document.getElementById('add-product-form').addEventListener('submit', createProduct);
    loadAdminOrders();
    loadAdminProducts();
});
