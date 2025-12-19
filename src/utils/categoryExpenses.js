const categories = [
  "food",
  "rent",
  "transport",
  "utilities",
  "entertainment",
  "health",
  "education",
  "shopping",
  "other",
];

function calculateDaysToToday(startDateString) {
  const startDate = new Date(startDateString);
  const today = new Date();
  startDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  const differenceInMilliseconds = today.getTime() - startDate.getTime();
  const millisecondsPerDay = 1000 * 60 * 60 * 24;
  const totalDays = Math.floor(differenceInMilliseconds / millisecondsPerDay);
  return totalDays;
}
function calculateMonthsToToday(startDateString) {
  const startDate = new Date(startDateString);
  const today = new Date();
  const startYear = startDate.getFullYear();
  const startMonth = startDate.getMonth();
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth();
  const totalMonths = (todayYear - startYear) * 12 + (todayMonth - startMonth);
  return totalMonths;
}

function calculateYearsToToday(startDateString) {
  const startDate = new Date(startDateString);
  const today = new Date();
  let fullYears = today.getFullYear() - startDate.getFullYear();
  if (
    today.getMonth() < startDate.getMonth() ||
    (today.getMonth() === startDate.getMonth() &&
      today.getDate() < startDate.getDate())
  ) {
    fullYears--;
  }

  return fullYears;
}

function calculateRecurringExpenses(expenses, totalExpenses) {
  for (const expense of expenses) {
    const expenseCategory = expense.category;
    const expensePrice = expense.price;
    const categoryIdx = categories.indexOf(expenseCategory);
    if (expense.frequency === "daily") {
      // daily
      const totalDays = Math.max(calculateDaysToToday(expense.created_at), 1);
      if (categoryIdx !== -1) {
        totalExpenses[categoryIdx].price += expensePrice * totalDays;
      } else {
        totalExpenses.push({
          category: expenseCategory,
          price: expensePrice * totalDays,
        });
      }
    } else if (expense.frequency === "monthly") {
      // monthly
      const totalMonths = Math.max(
        calculateMonthsToToday(expense.created_at),
        1
      );
      if (categoryIdx !== -1) {
        totalExpenses[categoryIdx].price += expensePrice * totalMonths;
      } else {
        totalExpenses.push({
          category: expenseCategory,
          price: expensePrice * totalMonths,
        });
      }
    } else {
      // yearly
      const totalYears = Math.max(calculateYearsToToday(expense.created_at), 1);
      if (categoryIdx !== -1) {
        totalExpenses[categoryIdx].price += expensePrice * totalYears;
      } else {
        totalExpenses.push({
          category: expenseCategory,
          price: expensePrice * totalYears,
        });
      }
    }
  }
}

function calculateNonRecurringExpenses(expenses, totalExpenses) {
  for (const expense of expenses) {
    const expensePrice = expense.price;
    const expenseCategory = expense.category;
    const categoryIdx = categories.indexOf(expenseCategory);
    if (categoryIdx !== -1) {
      totalExpenses[categoryIdx].price += expensePrice;
    } else {
      totalExpenses.push({
        category: expenseCategory,
        price: expensePrice,
      });
    }
  }
}

export default function calculateTotalExpensesByCategories(expenses) {
  const totalExpenses = categories.map((ct) => ({ category: ct, price: 0 }));
  calculateRecurringExpenses(
    expenses.filter((exp) => exp.recurring === true),
    totalExpenses
  );
  calculateNonRecurringExpenses(
    expenses.filter((exp) => exp.recurring === false),
    totalExpenses
  );
  return totalExpenses.filter((c) => c.price > 0);
}
