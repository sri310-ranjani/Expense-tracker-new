const expenseNameInput = document.getElementById("expense-name");
const expenseAmountInput = document.getElementById("expense-amount");
const addExpenseBtn = document.getElementById("add-expense");
const expensesList = document.getElementById("expenses-list");
const totalAmount = document.getElementById("total-amount");

let expenses = [];

addExpenseBtn.addEventListener("click", () => {
  const name = expenseNameInput.value.trim();
  const amount = parseFloat(expenseAmountInput.value);

  if (name !== "" && !isNaN(amount) && amount > 0) {
    const expense = {
      id: Date.now(),
      name: name,
      amount: amount,
    };

    expenses.push(expense);
    renderExpenses();
    clearInputs();
  }
});

function renderExpenses() {
  expensesList.innerHTML = "";

  let total = 0;

  expenses.forEach((expense) => {
    total += expense.amount;

    const expenseItem = document.createElement("div");
    expenseItem.className = "expense-item";

    expenseItem.innerHTML = `
      <div>
        <span class="expense-name">${expense.name}</span>
        <span class="expense-amount">- ₹${expense.amount.toFixed(2)}</span>
      </div>
      <button class="delete-btn" onclick="deleteExpense(${
        expense.id
      })">Delete</button>
    `;

    expensesList.appendChild(expenseItem);
  });

  totalAmount.textContent = total.toFixed(2);
}

function deleteExpense(id) {
  expenses = expenses.filter((expense) => expense.id !== id);
  renderExpenses();
}

function clearInputs() {
  expenseNameInput.value = "";
  expenseAmountInput.value = "";
}
