const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function daysInMonth(year, monthIndex) {
  return new Date(year, monthIndex + 1, 0).getDate();
}

export function getMonthlyTotalExpenses(expenses, year) {
  const today = new Date();
  const monthlyExpenses = months.map((month) => ({
    month,
    total: 0,
  }));

  for (const expense of expenses) {
    const startDate = new Date(expense.created_at);

    for (let monthIndex = 0; monthIndex < 12; monthIndex++) {
      const monthStart = new Date(year, monthIndex, 1);
      const monthEnd = new Date(
        year,
        monthIndex,
        daysInMonth(year, monthIndex)
      );

      // ❌ Skip future months
      if (monthStart > today) continue;

      // ❌ Skip months before expense existed
      if (monthEnd < startDate) continue;

      if (!expense.recurring) {
        // ✅ Non-recurring
        if (
          startDate.getFullYear() === year &&
          startDate.getMonth() === monthIndex
        ) {
          monthlyExpenses[monthIndex].total += expense.price;
        }
      } else {
        // ✅ Recurring
        if (expense.frequency === "daily") {
          const from = startDate > monthStart ? startDate : monthStart;
          const to = today < monthEnd ? today : monthEnd;

          const days = Math.floor((to - from) / (1000 * 60 * 60 * 24)) + 1;

          monthlyExpenses[monthIndex].total += expense.price * days;
        }

        if (expense.frequency === "monthly") {
          monthlyExpenses[monthIndex].total += expense.price;
        }

        if (expense.frequency === "yearly") {
          // Add once per year, in the month expense started
          if (startDate.getMonth() === monthIndex) {
            monthlyExpenses[monthIndex].total += expense.price;
          }
        }
      }
    }
  }

  return monthlyExpenses;
}
