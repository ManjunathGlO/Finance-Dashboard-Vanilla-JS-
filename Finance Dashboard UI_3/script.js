// ===== DATA =====
let transactions = [
  { date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { date: "2026-04-02", amount: 1000, category: "Food", type: "expense" }
];

// ===== THEME =====
function toggleTheme() {
  document.body.classList.toggle("light");
}

// ===== SUMMARY =====
function calculateSummary() {
  let income = 0, expense = 0;

  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });

  document.getElementById("balanceCard").innerText =
    "Balance: ₹" + (income - expense);

  document.getElementById("incomeCard").innerText =
    "Income: ₹" + income;

  document.getElementById("expenseCard").innerText =
    "Expenses: ₹" + expense;
}

// ===== TABLE =====
function renderTransactions() {
  const table = document.getElementById("transactionTable");
  table.innerHTML = "";

  transactions.forEach(t => {
    table.innerHTML += `
      <tr>
        <td>${t.date}</td>
        <td>₹${t.amount}</td>
        <td>${t.category}</td>
        <td>${t.type}</td>
      </tr>
    `;
  });
}

// ===== CHART =====
function renderCharts() {

  const trendCanvas = document.getElementById("trendChart");
  const categoryCanvas = document.getElementById("categoryChart");

  if (!trendCanvas || !categoryCanvas) return;

  new Chart(trendCanvas, {
    type: "line",
    data: {
      labels: transactions.map(t => t.date),
      datasets: [{
        label: "Amount",
        data: transactions.map(t => t.amount),
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false
    }
  });

  let categoryMap = {};

  transactions.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  new Chart(categoryCanvas, {
    type: "pie",
    data: {
      labels: Object.keys(categoryMap),
      datasets: [{
        data: Object.values(categoryMap)
      }]
    }
  });
}

// ===== INIT (ONLY ONE!) =====
function init() {
  renderCharts();
  calculateSummary();
  renderTransactions();
}

init();