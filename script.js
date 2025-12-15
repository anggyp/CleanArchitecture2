// Load navbar component
fetch("/navbar.html")
    .then(res => res.text())
    .then(html => document.getElementById("navbar").innerHTML = html);


// USERS
async function loadUsers() {
    const res = await fetch('/api/users');
    const users = await res.json();

    const container = document.getElementById("userCards");
    if (!container) return;

    container.innerHTML = users.map(u => `
    <div class="col-md-4">
      <div class="card shadow-sm mb-3">
        <div class="card-body">
          <h5>${u.name}</h5>
          <p>${u.email}</p>
          <button class="btn btn-sm btn-danger" onclick="deleteUser(${u.id})">Delete</button>
        </div>
      </div>
    </div>
  `).join("");
}

async function addUser() {
    const name = uname.value;
    const email = uemail.value;

    await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email })
    });

    loadUsers();
}

async function deleteUser(id) {
    await fetch(`/api/users/${id}`, { method: 'DELETE' });
    loadUsers();
}



// PRODUCTS
async function loadProducts() {
    const res = await fetch('/api/products');
    const products = await res.json();

    const container = document.getElementById("productCards");
    if (!container) return;

    container.innerHTML = products.map(p => `
    <div class="col-md-4">
      <div class="card shadow-sm mb-3">
        <div class="card-body">
          <h5>${p.name}</h5>
          <p class="fw-bold">Rp ${p.price.toLocaleString()}</p>
        </div>
      </div>
    </div>
  `).join("");
}

async function addProduct() {
    const name = pname.value;
    const price = parseFloat(pprice.value);

    await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, price })
    });

    loadProducts();
}



// ORDERS
async function loadOrders() {
    const res = await fetch('/api/orders');
    const orders = await res.json();

    const container = document.getElementById("orderCards");
    if (!container) return;

    container.innerHTML = orders.map(o => `
    <div class="col-md-4">
      <div class="card shadow-sm mb-3">
        <div class="card-body">
          <h5>Order #${o.id}</h5>
          <p><strong>User:</strong> ${o.orderUser}</p>
          <p><strong>Product:</strong> ${o.orderProduct}</p>
        </div>
      </div>
    </div>
  `).join("");
}

async function addOrder() {
    const orderUser = orderUser.value;
    const orderProduct = orderProduct.value;

    await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderUser, orderProduct })
    });

    loadOrders();
}


// Page-specific auto-load
loadUsers();
loadProducts();
loadOrders();