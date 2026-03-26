// ADMIN AUTH PROTECTION
let role = localStorage.getItem("role");
if (role !== "admin") {
  alert("Access Denied! Only admins can access this page.");
  window.location.href = "login.html";
}

// Sample Data
let users = JSON.parse(localStorage.getItem("users")) || [
  { name: "John Doe", email: "john@example.com", role: "user" },
  { name: "Admin User", email: "admin@example.com", role: "admin" }
];

let subscriptions = JSON.parse(localStorage.getItem("subscriptions")) || [
  { user: "John Doe", plan: "Monthly", status: "Active", payout: "₹0" }
];

let charities = JSON.parse(localStorage.getItem("charities")) || [
  { user: "John Doe", charity: "Education Fund", percent: 15 }
];

// FUNCTIONS
function logout() {
  localStorage.removeItem("role");
  window.location.href = "login.html";
}

// USER MANAGEMENT
function renderUsers() {
  let table = document.getElementById("userTable");
  table.innerHTML = `<tr>
    <th>Name</th>
    <th>Email</th>
    <th>Role</th>
    <th>Actions</th>
  </tr>`;

  users.forEach((u, i) => {
    let row = table.insertRow();
    row.insertCell(0).innerText = u.name;
    row.insertCell(1).innerText = u.email;
    row.insertCell(2).innerText = u.role;
    let actions = row.insertCell(3);
    actions.innerHTML = `<button onclick="editUser(${i})">Edit</button> 
                         <button onclick="deleteUser(${i})">Delete</button>`;
  });
}

function addUser() {
  let name = prompt("Enter user name:");
  let email = prompt("Enter user email:");
  let userRole = prompt("Enter role (user/admin):");
  if (name && email && userRole) {
    users.push({ name, email, role: userRole });
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();
  }
}

function editUser(index) {
  let user = users[index];
  let name = prompt("Edit Name:", user.name);
  let email = prompt("Edit Email:", user.email);
  let userRole = prompt("Edit Role (user/admin):", user.role);
  if (name && email && userRole) {
    users[index] = { name, email, role: userRole };
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();
  }
}

function deleteUser(index) {
  if (confirm("Are you sure to delete this user?")) {
    users.splice(index, 1);
    localStorage.setItem("users", JSON.stringify(users));
    renderUsers();
  }
}

// SUBSCRIPTION TABLE
function renderSubscriptions() {
  let table = document.getElementById("subscriptionTable");
  table.innerHTML = `<tr>
    <th>User</th>
    <th>Subscription</th>
    <th>Status</th>
    <th>Payout</th>
  </tr>`;
  subscriptions.forEach(s => {
    let row = table.insertRow();
    row.insertCell(0).innerText = s.user;
    row.insertCell(1).innerText = s.plan;
    row.insertCell(2).innerText = s.status;
    row.insertCell(3).innerText = s.payout;
  });
}

// CHARITY TABLE
function renderCharities() {
  let table = document.getElementById("charityTable");
  table.innerHTML = `<tr>
    <th>User</th>
    <th>Charity</th>
    <th>Contribution %</th>
  </tr>`;
  charities.forEach(c => {
    let row = table.insertRow();
    row.insertCell(0).innerText = c.user;
    row.insertCell(1).innerText = c.charity;
    row.insertCell(2).innerText = c.percent + "%";
  });
}

// DRAW SYSTEM
function runAdminDraw() {
  if (users.length === 0) {
    alert("No users to draw from!");
    return;
  }
  let winnerIndex = Math.floor(Math.random() * users.length);
  document.getElementById("adminResult").innerText =
    "Winner: " + users[winnerIndex].name;
}

// INIT
renderUsers();
renderSubscriptions();
renderCharities();