const starterProducts = [
  {
    name: "HP EliteBook 840",
    brand: "HP",
    price: 350,
    stock: 5,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  },
  {
    name: "Dell Latitude",
    brand: "Dell",
    price: 400,
    stock: 4,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
  },
  {
    name: "MacBook Air",
    brand: "Apple",
    price: 850,
    stock: 3,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600"
  },
  {
    name: "Lenovo ThinkPad",
    brand: "Lenovo",
    price: 450,
    stock: 6,
    image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=600"
  }
];

let products = JSON.parse(localStorage.getItem("laptopProducts")) || starterProducts;
let sales = JSON.parse(localStorage.getItem("laptopSales")) || [];
let customers = JSON.parse(localStorage.getItem("laptopCustomers")) || [];
let expenses = JSON.parse(localStorage.getItem("laptopExpenses")) || [];

function save() {
  localStorage.setItem("laptopProducts", JSON.stringify(products));
  localStorage.setItem("laptopSales", JSON.stringify(sales));
  localStorage.setItem("laptopCustomers", JSON.stringify(customers));
  localStorage.setItem("laptopExpenses", JSON.stringify(expenses));
}

function money(n) {
  return "$" + Number(n).toFixed(2);
}

function totalSales() {
  return sales.reduce((sum, s) => sum + Number(s.price), 0);
}

function totalExpenses() {
  return expenses.reduce((sum, e) => sum + Number(e.amount), 0);
}

function safe(value) {
  return String(value).replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;",
    '"':"&quot;", "'":"&#39;"
  })[c]);
}

function showPage(page) {
  document.getElementById("pageTitle").textContent = page;
  const content = document.getElementById("content");

  if (page === "Dashboard") {
    content.innerHTML = `
      <div class="cards">
        <div class="card"><h3>Total Products</h3><p>${products.length}</p></div>
        <div class="card"><h3>Total Sales</h3><p>${sales.length}</p></div>
        <div class="card"><h3>Customers</h3><p>${customers.length}</p></div>
        <div class="card"><h3>Revenue</h3><p>${money(totalSales())}</p></div>
      </div>
      <div class="panel">
        <h2>Welcome to TechStore 💻</h2>
        <p>Manage your laptop business from one place.</p>
      </div>`;
  }

  else if (page === "Products") {
    content.innerHTML = `
      <div class="panel">
        <h2>Add New Laptop</h2>
        <input id="pname" placeholder="Laptop name">
        <input id="brand" placeholder="Brand">
        <input id="price" type="number" min="0.01" step="0.01" placeholder="Price ($)">
        <input id="stock" type="number" min="0" placeholder="Stock">
        <button class="action" onclick="addProduct()">Add Product</button>
      </div>
      <div class="products">
        ${products.map((p,i) => `
          <div class="product">
            <img src="${safe(p.image)}" alt="${safe(p.name)}">
            <h3>${safe(p.name)}</h3>
            <p>Brand: ${safe(p.brand)}</p>
            <p>Price: ${money(p.price)}</p>
            <p>Stock: ${p.stock}</p>
            <button class="action" onclick="sellProduct(${i})">Sell Laptop</button>
          </div>
        `).join("")}
      </div>`;
  }

  else if (page === "Sales") {
    content.innerHTML = `
      <div class="panel">
        <h2>Sales History</h2>
        <table>
          <tr><th>Product</th><th>Customer</th><th>Price</th><th>Date</th></tr>
          ${sales.map(s => `
            <tr>
              <td>${safe(s.product)}</td>
              <td>${safe(s.customer)}</td>
              <td>${money(s.price)}</td>
              <td>${safe(s.date)}</td>
            </tr>`).join("")}
        </table>
      </div>`;
  }

  else if (page === "Customers") {
    content.innerHTML = `
      <div class="panel">
        <h2>Add Customer</h2>
        <input id="cname" placeholder="Customer name">
        <input id="cphone" placeholder="Phone number">
        <button class="action" onclick="addCustomer()">Save Customer</button>
        <table>
          <tr><th>Name</th><th>Phone</th></tr>
          ${customers.map(c => `
            <tr><td>${safe(c.name)}</td><td>${safe(c.phone)}</td></tr>
          `).join("")}
        </table>
      </div>`;
  }

  else if (page === "Inventory") {
    content.innerHTML = `
      <div class="panel">
        <h2>Stock Inventory</h2>
        <table>
          <tr><th>Laptop</th><th>Brand</th><th>Stock</th></tr>
          ${products.map(p => `
            <tr>
              <td>${safe(p.name)}</td>
              <td>${safe(p.brand)}</td>
              <td>${p.stock}</td>
            </tr>`).join("")}
        </table>
      </div>`;
  }

  else if (page === "Reports") {
    content.innerHTML = `
      <div class="panel">
        <h2>Business Report</h2>
        <p>Total Sales: ${money(totalSales())}</p>
        <p>Total Expenses: ${money(totalExpenses())}</p>
        <h3>Estimated Profit: ${money(totalSales()-totalExpenses())}</h3>
        <button class="action" onclick="window.print()">Print Report</button>
      </div>`;
  }

  else if (page === "Expenses") {
    content.innerHTML = `
      <div class="panel">
        <h2>Add Expense</h2>
        <input id="ename" placeholder="Expense name">
        <input id="eamount" type="number" min="0.01" step="0.01" placeholder="Amount">
        <button class="action" onclick="addExpense()">Save Expense</button>
        <h3>Total Expenses: ${money(totalExpenses())}</h3>
        <table>
          <tr><th>Expense</th><th>Amount</th></tr>
          ${expenses.map(e => `
            <tr><td>${safe(e.name)}</td><td>${money(e.amount)}</td></tr>
          `).join("")}
        </table>
      </div>`;
  }

  else if (page === "Categories") {
    content.innerHTML = `<div class="panel">
      <h2>Laptop Brands</h2>
      <p>HP | Dell | Lenovo | Apple | Asus | Acer</p>
    </div>`;
  }

  else if (page === "Purchases") {
    content.innerHTML = `<div class="panel"><h2>Purchases</h2>
    <p>Purchase management section.</p></div>`;
  }

  else if (page === "Warranty") {
    content.innerHTML = `<div class="panel"><h2>Warranty Management</h2>
    <p>Keep track of laptop warranty records here.</p></div>`;
  }

  else {
    content.innerHTML = `<div class="panel"><h2>${page}</h2>
    <p>This section is ready for further development.</p></div>`;
  }
}

function addProduct() {
  const name = document.getElementById("pname").value.trim();
  const brand = document.getElementById("brand").value.trim();
  const price = Number(document.getElementById("price").value);
  const stock = Number(document.getElementById("stock").value);

  if (!name || !brand || !Number.isFinite(price) || price <= 0 ||
      !Number.isInteger(stock) || stock < 0) {
    alert("Enter valid laptop details");
    return;
  }

  products.push({
    name, brand, price, stock,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600"
  });

  save();
  showPage("Products");
}

function sellProduct(index) {
  const product = products[index];
  if (!product || product.stock < 1) {
    alert("Laptop is out of stock");
    return;
  }

  const customer = prompt("Enter customer name:");
  if (customer === null || !customer.trim()) return;

  const serial = prompt("Enter laptop serial number (optional):") || "Not recorded";

  sales.push({
    product: product.name,
    customer: customer.trim(),
    price: product.price,
    serial,
    date: new Date().toLocaleDateString()
  });

  product.stock--;
  save();
  alert("Sale successfully recorded!");
  showPage("Sales");
}

function addCustomer() {
  const name = document.getElementById("cname").value.trim();
  const phone = document.getElementById("cphone").value.trim();

  if (!name) return alert("Enter customer name");

  customers.push({name, phone});
  save();
  showPage("Customers");
}

function addExpense() {
  const name = document.getElementById("ename").value.trim();
  const amount = Number(document.getElementById("eamount").value);

  if (!name || !Number.isFinite(amount) || amount <= 0) {
    return alert("Enter valid expense details");
  }

  expenses.push({name, amount});
  save();
  showPage("Expenses");
}

showPage("Dashboard");