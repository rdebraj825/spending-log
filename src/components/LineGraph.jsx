import { getMonthlyTotalExpenses } from "../utils/monthlyExpense";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

export default function LineGraph({ expenses }) {
  const currentYear = new Date().getFullYear();
  const monthlyExpenses = getMonthlyTotalExpenses(expenses, currentYear);

  const data = {
    labels: monthlyExpenses.map((m) => m.month),
    datasets: [
      {
        label: `Monthly Expenses (${currentYear})`,
        data: monthlyExpenses.map((m) => m.total),
        borderColor: "#22C55E",
        backgroundColor: "rgba(34,197,94,0.2)",
        tension: 0.4,
        pointRadius: 4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "top" },
      title: {
        display: true,
        text: "Monthly Expense Trend",
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `₹ ${ctx.raw}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value) => `₹ ${value}`,
        },
      },
    },
  };

  return (
    <div className="w-full h-87.5 md:h-112.5">
      <Line data={data} options={options} />
    </div>
  );
}
