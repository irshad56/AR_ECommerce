if (window.location.protocol === 'file:') {
    alert('Admin dashboard must be accessed via http://localhost:5000/admin.html');
}

const API_BASE = window.location.origin && window.location.origin !== 'null'
    ? window.location.origin
    : 'http://localhost:5000';

let adminProducts = [];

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

async function loadAdminOrders() {
    const token = localStorage.getItem('token');
    if (!token) { window.location.href = 'admin-login.html'; return; }

    try {
        const res = await fetch(API_BASE + '/api/admin/orders', {
            headers: { Authorization: 'Bearer ' + token }
        });
        const orders = await res.json();
        const tbody = document.querySelector('#orders-table tbody');
        tbody.innerHTML = '';

        orders.forEach(o => {
            const tr = document.createElement('tr');
            const pStatus = o.paymentStatus || 'unpaid';
            const payClass = pStatus === 'completed' ? 'badge-paid' : 'badge-unpaid';
            const detailsHtml = (o.items || []).map(item => {
                const itemProduct = item.product || {};
                const productFromCatalog = typeof itemProduct === 'string'
                    ? adminProducts.find(p => p._id === itemProduct || p.id === itemProduct)
                    : (itemProduct && itemProduct._id ? adminProducts.find(p => p._id === itemProduct._id || p.id === itemProduct._id) : undefined);
                const name = item.name || (typeof itemProduct === 'object' ? itemProduct.name : '') || productFromCatalog?.name || 'Item';
                const variant = item.variant || (typeof itemProduct === 'object' ? itemProduct.variant : '') || '';
                const quantity = Number(item.quantity) || 0;
                const itemTotal = Number(item.price || 0) * quantity;
                const image = item.image || (typeof itemProduct === 'object' ? itemProduct.image : '') || productFromCatalog?.image || '';
                return `
                    <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px;">
                        <img src="${image || 'https://via.placeholder.com/50?text=No+Image'}" alt="${name}" style="width:50px; height:50px; object-fit:cover; border-radius:8px; border:1px solid #eee;" onerror="this.src='https://via.placeholder.com/50?text=No+Image'" />
                        <div>
                            <strong>${name}</strong>${variant ? ` (${variant})` : ''}<br>
                            Qty: ${quantity} — ₹${itemTotal}
                        </div>
                    </div>`;
            }).join('');
            const proofLink = o.paymentScreenshotUrl
                ? `<a href="${o.paymentScreenshotUrl}" target="_blank" rel="noopener" style="color:#0f62fe;">View proof</a>`
                : '<span style="color:#777;">No screenshot</span>';

            tr.innerHTML = `
                <td style="font-family:monospace; font-size:12px;">${o._id.slice(-6)}</td>
                <td>
                    <div style="font-weight:600">${o.user?.name || 'Guest'}</div>
                    <div style="font-size:12px; color:#666">${o.user?.email || ''}</div>
                </td>
                <td style="font-size:13px; line-height:1.4; color:#333;">${detailsHtml}</td>
                <td style="font-weight:600">₹${o.totalPrice}</td>
                <td><span class="badge ${payClass}">${pStatus}</span></td>
            `;

            const statusTd = document.createElement('td');
            const select = document.createElement('select');
            select.className = `status-select badge-${o.status || 'pending'}`;
            ['pending', 'processing', 'shipped', 'delivered', 'cancelled'].forEach(s => {
                const opt = document.createElement('option');
                opt.value = s;
                opt.textContent = s;
                if (o.status === s) opt.selected = true;
                select.appendChild(opt);
            });
            select.onchange = () => { select.className = `status-select badge-${select.value}`; };
            statusTd.appendChild(select);
            tr.appendChild(statusTd);

            const proofTd = document.createElement('td');
            proofTd.innerHTML = proofLink;
            tr.appendChild(proofTd);

            const actionTd = document.createElement('td');
            const btn = document.createElement('button');
            btn.textContent = 'Update';
            btn.classList.add('auth-btn');
            btn.onclick = async () => {
                try {
                    const r = await fetch(API_BASE + `/api/admin/orders/${o._id}/status`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                        body: JSON.stringify({ status: select.value })
                    });
                    if (r.ok) { alert('Status updated'); loadAdminOrders(); }
                } catch (e) { alert('Update failed'); }
            };
            actionTd.appendChild(btn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
        updateSummaryCards(orders, null);
    } catch (e) { console.error(e); }
}

async function loadAdminProducts() {
    const token = localStorage.getItem('token');
    if (!token) return;
    try {
        const res = await fetch(API_BASE + '/api/admin/products', {
            headers: { Authorization: 'Bearer ' + token }
        });
        const products = await res.json();
        adminProducts = products;
        const tbody = document.querySelector('#products-table tbody');
        tbody.innerHTML = '';

        products.forEach(p => {
            const tr = document.createElement('tr');
            
            // Image Cell
            const imageTd = document.createElement('td');
            const thumb = document.createElement('img');
            // Logic to handle empty or broken URLs
            thumb.src = p.image && p.image.trim() !== "" ? p.image : 'https://via.placeholder.com/80?text=Food';
            thumb.className = 'product-thumb';
            thumb.onerror = () => { thumb.src = 'https://via.placeholder.com/80?text=Error'; };
            imageTd.appendChild(thumb);

            const nameTd = document.createElement('td');
            nameTd.innerHTML = `<div style="font-weight:600">${p.name}</div><div style="font-size:12px; color:#777">${p.category}</div>`;

            const priceTd = document.createElement('td');
            // Always show a single base price input for simplicity
            const priceInput = document.createElement('input');
            priceInput.type = 'number';
            priceInput.min = '0';
            priceInput.step = '0.01';
            priceInput.placeholder = 'Base Price';
            
            // Set the base price - use the minimum price from prices object, or the price field
            if (p.prices && Object.keys(p.prices).length > 0) {
                const prices = Object.values(p.prices);
                priceInput.value = Math.min(...prices);
            } else {
                priceInput.value = p.price || 0;
            }
            
            priceInput.style.width = '80px';
            priceTd.appendChild(priceInput);

            const qtyTd = document.createElement('td');
            const qtyInput = document.createElement('input');
            qtyInput.type = 'number';
            qtyInput.value = p.quantity || 0;
            qtyInput.style.width = '60px';
            qtyTd.appendChild(qtyInput);

            tr.appendChild(document.createElement('td')).innerHTML = `<small style="font-family:monospace">${p._id.slice(-6)}</small>`;
            tr.appendChild(imageTd);
            tr.appendChild(nameTd);
            tr.appendChild(document.createElement('td')).textContent = p.category;
            tr.appendChild(priceTd);
            tr.appendChild(qtyTd);

            const actionTd = document.createElement('td');
            const saveBtn = document.createElement('button');
            saveBtn.textContent = 'Save';
            saveBtn.className = 'auth-btn';
            saveBtn.onclick = async () => {
                const basePrice = Number(priceInput.value);
                if (isNaN(basePrice) || basePrice < 0) {
                    alert('Please enter a valid base price');
                    return;
                }
                
                // Calculate prices based on base price
                const calculatedPrices = {
                    "250g": basePrice,
                    "500g": basePrice * 2,
                    "1kg": Math.round(basePrice * 3.75) // Round to nearest rupee
                };
                
                const body = { 
                    price: basePrice,
                    prices: calculatedPrices,
                    quantity: Number(qtyInput.value)
                };
                
                try {
                    await fetch(API_BASE + `/api/admin/products/${p._id}`, {
                        method: 'PUT',
                        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
                        body: JSON.stringify(body)
                    });
                    alert('Product updated successfully');
                    loadAdminProducts();
                } catch (error) {
                    alert('Update failed: ' + error.message);
                }
            };

            const delBtn = document.createElement('button');
            delBtn.textContent = 'Delete';
            delBtn.className = 'secondary-btn';
            delBtn.onclick = async () => {
                if(confirm('Delete this product?')) {
                    await fetch(API_BASE + `/api/admin/products/${p._id}`, {
                        method: 'DELETE',
                        headers: { Authorization: 'Bearer ' + token }
                    });
                    loadAdminProducts();
                }
            };

            actionTd.appendChild(saveBtn);
            actionTd.appendChild(delBtn);
            tr.appendChild(actionTd);
            tbody.appendChild(tr);
        });
        updateSummaryCards(null, products);
    } catch (e) { console.error(e); }
}

async function createProduct(event) {
    event.preventDefault();
    const token = localStorage.getItem('token');
    const body = {
        name: document.getElementById('new-product-name').value,
        category: document.getElementById('new-product-category').value,
        price: Number(document.getElementById('new-product-price').value),
        quantity: Number(document.getElementById('new-product-quantity').value),
        image: document.getElementById('new-product-image').value,
        description: document.getElementById('new-product-description').value
    };

    try {
        const r = await fetch(API_BASE + '/api/admin/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify(body)
        });
        if (r.ok) {
            alert('Product Created');
            document.getElementById('add-product-form').reset();
            document.getElementById('new-product-preview').classList.add('hidden');
            toggleAddProductForm();
            loadAdminProducts();
        }
    } catch (e) { alert('Create failed'); }
}

function updateNewProductPreview() {
    const url = document.getElementById('new-product-image').value;
    const previewImg = document.getElementById('new-product-preview');
    if (url && url.trim() !== "") {
        previewImg.src = url;
        previewImg.classList.remove('hidden');
    } else {
        previewImg.classList.add('hidden');
    }
}

function toggleAddProductForm() {
    document.getElementById('add-product-form').classList.toggle('hidden');
}

function logout() {
    localStorage.clear();
    window.location.href = 'admin-login.html';
}

window.addEventListener('DOMContentLoaded', async () => {
    document.getElementById('logout-link').addEventListener('click', logout);
    document.getElementById('toggle-add-product').addEventListener('click', toggleAddProductForm);
    document.getElementById('cancel-add-product').addEventListener('click', toggleAddProductForm);
    document.getElementById('add-product-form').addEventListener('submit', createProduct);
    
    // Live preview listener
    document.getElementById('new-product-image').addEventListener('input', updateNewProductPreview);
    
    await loadAdminProducts();
    loadAdminOrders();
});