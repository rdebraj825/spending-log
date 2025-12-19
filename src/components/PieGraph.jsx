import calculateTotalExpensesByCategories from "../utils/categoryExpenses";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const categoryColors = {
  food: "#22C55E",
  rent: "#EF4444",
  transport: "#3B82F6",
  utilities: "#F59E0B",
  entertainment: "#A855F7",
  health: "#EC4899",
  education: "#0EA5E9",
  shopping: "#8B5CF6",
  other: "#6B7280",
};

export default function PieGraph({ expenses }) {
  const categoryWiseExpenses = calculateTotalExpensesByCategories(expenses);
  const filtered = categoryWiseExpenses.filter((c) => c.price > 0);

  const data = {
    labels: filtered.map((c) => c.category),
    datasets: [
      {
        data: filtered.map((c) => c.price),
        backgroundColor: filtered.map((c) => categoryColors[c.category]),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
        labels: {
          boxWidth: 12,
          font: {
            size: 12,
          },
        },
      },
      title: { display: true, text: "Overall Expenses Category-wise" },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const label = ctx.label;
            const value = ctx.raw;
            return `${label}: ₹ ${value}`;
          },
        },
      },
    },
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "400px",
        height: "300px",
        margin: "0 auto",
      }}
    >
      <Pie data={data} options={options} />
    </div>
  );
}
