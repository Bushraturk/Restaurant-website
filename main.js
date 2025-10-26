// / Get DOM elements
const loginForm = document.getElementById('loginForm');
const dashboard = document.getElementById('dashboard');
const loginSection = document.getElementById('login-section');
const staffName = document.getElementById('staffName');
const orderTableBody = document.getElementById('orderTableBody');
const logoutBtn = document.getElementById('logoutBtn');

// Sample Orders (can be fetched from backend later)
const orders = [
  { id: "ORD101", table: 5, item: "Butter Chicken", status: "Preparing" },
  { id: "ORD102", table: 2, item: "Paneer Masala", status: "Served" },
  { id: "ORD103", table: 7, item: "Chocolate Lava Cake", status: "Completed" }
];

// Handle Login Form Submit
loginForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();

  // Simple login check (you can replace with backend auth later)
  if (username === "admin" && password === "1234") {
    staffName.textContent = username;
    loginSection.style.display = "none";
    dashboard.style.display = "block";

    // Populate order table
    orderTableBody.innerHTML = "";
    orders.forEach(order => {
      const tr = document.createElement('tr');

      let statusClass = "";
      if (order.status.toLowerCase() === "preparing") statusClass = "preparing";
      else if (order.status.toLowerCase() === "served") statusClass = "served";
      else if (order.status.toLowerCase() === "completed") statusClass = "completed";

      tr.innerHTML = `
        <td>${order.id}</td>
        <td>${order.table}</td>
        <td>${order.item}</td>
        <td><span class="status ${statusClass}">${order.status}</span></td>
      `;
      orderTableBody.appendChild(tr);
    });
  } else {
    alert("Invalid username or password!");
  }
});

// Logout functionality
logoutBtn.addEventListener('click', () => {
  dashboard.style.display = "none";
  loginSection.style.display = "flex";
  loginForm.reset();
});
