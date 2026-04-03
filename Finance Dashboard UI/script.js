let role = "viewer";

let transactions = [
  { date: "2026-04-01", amount: 5000, category: "Salary", type: "income" },
  { date: "2026-04-02", amount: 1000, category: "Food", type: "expense" },
  { date: "2026-04-03", amount: 2000, category: "Shopping", type: "expense" }
];

const roleSelect = document.getElementById("roleSelect");

roleSelect.addEventListener("change", (e) => {
  role = e.target.value;
  document.getElementById("adminActions").style.display =
    role === "admin" ? "block" : "none";
});

function renderTransactions(data) {
  const table = document.getElementById("transactionTable");
  table.innerHTML = "";

  data.forEach(t => {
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

function addTransaction() {
  const amount = prompt("Enter amount:");
  const category = prompt("Enter category:");
  const type = prompt("income/expense");

  transactions.push({
    date: new Date().toISOString().split("T")[0],
    amount: Number(amount),
    category,
    type
  });

  init();
}

function renderInsights() {
  let categoryTotals = {};

  transactions.forEach(t => {
    if (t.type === "expense") {
      categoryTotals[t.category] =
        (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  let maxCategory = Object.keys(categoryTotals).reduce((a, b) =>
    categoryTotals[a] > categoryTotals[b] ? a : b
  );

  document.getElementById("insightsText").innerText =
    `Highest spending category: ${maxCategory}`;
}

document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(value)
  );

  renderTransactions(filtered);
});

function renderCharts() {
  const trendCtx = document.getElementById("trendChart");

  new Chart(trendCtx, {
    type: "line",
    data: {
      labels: transactions.map(t => t.date),
      datasets: [{
        label: "Amount",
        data: transactions.map(t => t.amount)
      }]
    }
  });

  const categoryMap = {};
  transactions.forEach(t => {
    categoryMap[t.category] =
      (categoryMap[t.category] || 0) + t.amount;
  });

  const catCtx = document.getElementById("categoryChart");

  new Chart(catCtx, {
    type: "pie",
    data: {
      labels: Object.keys(categoryMap),
      datasets: [{
        data: Object.values(categoryMap)
      }]
    }
  });
}

function init() {
  renderTransactions(transactions);
  calculateSummary();
  renderInsights();
  renderCharts();
}
localStorage.setItem("transactions", JSON.stringify(transactions));
init();