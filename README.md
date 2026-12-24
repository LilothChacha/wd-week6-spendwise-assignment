# SpendWise – Week 6 JavaScript Foundation

## What the project does
SpendWise is a simple personal budget dashboard. It lets a user enter a monthly budget and expense amounts for food, transport, and other spending. JavaScript calculates the total expenses and remaining balance. The results appear in the browser console and update the dashboard summary cards.

## Files in this project
- `index.html` – contains the dashboard structure and links the CSS and JavaScript files.
- `style.css` – controls the colours, layout, cards, typography, and responsive design.
- `script.js` – collects user input, stores values, performs calculations, and displays results.
- `README.md` – explains the project and the JavaScript concepts used.

## JavaScript concepts implemented
- Variables and data types (`let`, `const`, and numbers).
- User input using `prompt()`.
- Input validation using a loop and `Number()`.
- Arithmetic calculations.
- Reusable functions.
- Conditional statements (`if/else`).
- DOM selection and event listeners.
- Console output using `console.log()` and `console.warn()`.

## How variables are used
The variables `monthlyBudget`, `foodExpense`, `transportExpense`, and `otherExpense` store the budget and expense amounts entered by the user. `totalExpenses` stores the sum of the expenses, while `remainingBalance` stores the budget left after expenses.

The values are numbers so JavaScript can calculate them correctly. The `const` variables inside functions hold values that are not reassigned.

## How user input is collected
When the user clicks **Enter budget details**, JavaScript uses `prompt()` to ask for the monthly budget, food expenses, transport expenses, and other expenses. The `askForAmount()` function checks that each answer is a valid non-negative number. The user can cancel a prompt to stop the calculation.

## How calculations are performed
`calculateTotalExpenses()` adds the three expense amounts. `calculateRemainingBalance()` subtracts total expenses from the monthly budget:

`Remaining balance = Monthly budget - Total expenses`

If the result is negative, SpendWise displays an over-budget warning in the console and on the dashboard.

## How functions organize the code
- `askForAmount()` collects and validates one amount.
- `calculateTotalExpenses()` adds expense values.
- `calculateRemainingBalance()` calculates the remaining budget.
- `formatCurrency()` formats numbers as Kenyan shillings.
- `runBudgetCalculator()` brings the steps together: it collects input, calls the calculation functions, logs results, and updates the dashboard.

## How to run and test
1. Open the project folder in Visual Studio Code.
2. Open `index.html` with Live Server, or open it in a browser.
3. Open the browser developer tools: press `F12`, then select **Console**.
4. Click **Enter budget details** and enter test values.
5. Check the dashboard cards and the labelled console results.

### Example test
- Monthly budget: KSh 20,000
- Food: KSh 4,000
- Transport: KSh 2,000
- Other: KSh 3,000
- Expected total expenses: KSh 9,000
- Expected remaining balance: KSh 11,000

The dashboard uses example category/activity cards for presentation. The JavaScript calculation uses the amounts entered through the prompts.
