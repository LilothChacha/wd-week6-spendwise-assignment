// SpendWise - Week 6 JavaScript foundation

// Variables store the budgeting information used by the application.
let monthlyBudget = 0;
let foodExpense = 0;
let transportExpense = 0;
let otherExpense = 0;
let totalExpenses = 0;
let remainingBalance = 0;

// Function to calculate the total expenses.
function calculateTotalExpenses(food, transport, other) {
  return food + transport + other;
}

// Function to calculate the money remaining after expenses.
function calculateRemainingBalance(budget, expenses) {
  return budget - expenses;
}

// Convert a number to a Kenyan shilling display string.
function formatCurrency(amount) {
  return new Intl.NumberFormat("en-KE", {
    style: "currency",
    currency: "KES",
    minimumFractionDigits: 2
  }).format(amount);
}

// Ask for a valid non-negative number. The user can cancel a prompt.
function askForAmount(message) {
  while (true) {
    const answer = prompt(message);

    if (answer === null) {
      return null;
    }

    const amount = Number(answer.trim());

    if (answer.trim() !== "" && Number.isFinite(amount) && amount >= 0) {
      return amount;
    }

    alert("Please enter a valid number that is zero or greater.");
  }
}

// Collect information, calculate the budget and display the results.
function runBudgetCalculator() {
  const budgetInput = askForAmount("Enter your monthly budget in KSh:");
  if (budgetInput === null) {
    console.log("SpendWise: Budget setup was cancelled.");
    return;
  }

  const foodInput = askForAmount("Enter your food expenses in KSh:");
  if (foodInput === null) return;

  const transportInput = askForAmount("Enter your transport expenses in KSh:");
  if (transportInput === null) return;

  const otherInput = askForAmount("Enter your other expenses in KSh:");
  if (otherInput === null) return;

  // Store the user's input in the application variables.
  monthlyBudget = budgetInput;
  foodExpense = foodInput;
  transportExpense = transportInput;
  otherExpense = otherInput;

  // Call reusable functions to perform the calculations.
  totalExpenses = calculateTotalExpenses(foodExpense, transportExpense, otherExpense);
  remainingBalance = calculateRemainingBalance(monthlyBudget, totalExpenses);

  // Clearly labelled results in the browser console.
  console.clear();
  console.log("===== SPENDWISE BUDGET SUMMARY =====");
  console.log("Monthly budget:", formatCurrency(monthlyBudget));
  console.log("Food expenses:", formatCurrency(foodExpense));
  console.log("Transport expenses:", formatCurrency(transportExpense));
  console.log("Other expenses:", formatCurrency(otherExpense));
  console.log("Total expenses:", formatCurrency(totalExpenses));
  console.log("Remaining balance:", formatCurrency(remainingBalance));

  if (remainingBalance < 0) {
    console.warn("Warning: Your expenses are greater than your budget.");
  } else {
    console.log("Status: You are within your budget.");
  }

  // Update the dashboard cards so the results are also visible on the page.
  document.getElementById("totalBudget").textContent = formatCurrency(monthlyBudget);
  document.getElementById("totalExpenses").textContent = formatCurrency(totalExpenses);
  document.getElementById("remainingBalance").textContent = formatCurrency(remainingBalance);
  document.getElementById("balanceMessage").textContent =
    remainingBalance < 0
      ? "You are over budget. Review your spending."
      : "You have money remaining in your budget.";
}

// Start the calculator when the user clicks the dashboard button.
document.addEventListener("DOMContentLoaded", function () {
  const startButton = document.getElementById("startBudget");
  startButton.addEventListener("click", runBudgetCalculator);

  console.log("SpendWise JavaScript loaded successfully.");
  console.log("Click 'Enter budget details' to calculate your budget.");
});
