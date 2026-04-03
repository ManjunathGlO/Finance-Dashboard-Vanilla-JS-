let role = "viewer";

let transactions = [
  { date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { date: "2026-04-02", amount: 1000, category: "Food", type: "expense" }
];
const themeBtn = document.getElementById("themeBtn");

// Load saved theme
if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
  themeBtn.innerText = "🌞 Light";
}

// Toggle
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    themeBtn.innerText = "🌞 Light";
    localStorage.setItem("theme", "light");
  } else {
    themeBtn.innerText = "🌙 Dark";
    localStorage.setItem("theme", "dark");
  }
});

// Role change
document.getElementById("roleSelect").onchange = (e) => {
  role = e.target.value;
  document.getElementById("addBtn").style.display =
    role === "admin" ? "block" : "none";
};

// Render table
function renderTable(data) {
  const table = document.getElementById("table");
  table.innerHTML = "";

  data.forEach(t => {
    table.innerHTML += `
      <tr>
        <td>${t.date}</td>
        <td>${t.amount}</td>
        <td>${t.category}</td>
        <td>${t.type}</td>
      </tr>
    `;
  });
}

// Summary
function summary() {
  let income = 0, expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("balance").innerText =
    "Balance: ₹" + (income - expense);
  document.getElementById("income").innerText =
    "Income: ₹" + income;
  document.getElementById("expense").innerText =
    "Expense: ₹" + expense;
}

// Add transaction
document.getElementById("addBtn").onclick = () => {
  let amount = prompt("Amount?");
  let category = prompt("Category?");
  let type = prompt("income or expense?");

  transactions.push({
    date: new Date().toISOString().split("T")[0],
    amount: Number(amount),
    category,
    type
  });

  init();
};

// Search
document.getElementById("search").oninput = (e) => {
  let value = e.target.value.toLowerCase();

  let filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(value)
  );

  renderTable(filtered);
};

// Chart
function chart() {
  new Chart(document.getElementById("chart"), {
    type: "bar",
    data: {
      labels: transactions.map(t => t.date),
      datasets: [{
        label: "Amount",
        data: transactions.map(t => t.amount)
      }]
    }
  });
}

// Insights
function insight() {
  let expense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  document.getElementById("insight").innerText =
    "Total spending: ₹" + expense;
}

// Init
function init() {
  renderTable(transactions);
  summary();
  chart();
  insight();
}

init();