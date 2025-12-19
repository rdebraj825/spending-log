import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { findAll } from "../supabase/expense.service";
import PieGraph from "../components/PieGraph";
import LineGraph from "../components/LineGraph";

export default function ExpensesOverview() {
  const { user } = useContext(AuthContext);
  const [data, setData] = useState([]);
  const [errorMsg, setErrorMsg] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllExpenses() {
      try {
        const expenses = await findAll(user.id);
        setData(expenses);
      } catch (error) {
        setErrorMsg(error.message || "Failed to fetch expenses");
      } finally {
        setLoading(false);
      }
    }

    fetchAllExpenses();
  }, [user.id]);

  if (loading) {
    return <p className="text-center text-gray-500">Loading expenses...</p>;
  }

  if (errorMsg) {
    return (
      <p className="text-center text-red-600 bg-red-50 p-3 rounded-lg">
        {errorMsg}
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-10">
      <h1 className="text-2xl font-semibold text-gray-800">Expense Overview</h1>
      <h2 className="text-lg font-medium text-gray-700 mb-4">
        Monthly Expenses (Current Year)
      </h2>
      <LineGraph expenses={data} />
      <h2 className="text-lg font-medium text-gray-700 mb-4">
        Category-wise Expenses
      </h2>
      <PieGraph expenses={data} />
    </div>
  );
}
