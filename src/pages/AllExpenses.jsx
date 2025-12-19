import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { findAll, remove, update } from "../supabase/expense.service";
import ExpenseInfoModal from "../components/ExpenseInfoModal";
import EditExpenseModal from "../components/EditExpenseModal";
import downloadCSV from "../utils/convertToCSV";

const ITEMS_PER_PAGE = 5;

export default function AllExpenses() {
  const { user } = useContext(AuthContext);

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const [selectedExpense, setSelectedExpense] = useState(null);
  const [editExpense, setEditExpense] = useState(null);

  const [formData, setFormData] = useState({});
  const [saving, setSaving] = useState(false);

  /* ---------------- Fetch Expenses ---------------- */
  async function fetchAllExpenses() {
    try {
      setLoading(true);
      const data = await findAll(user.id);
      setExpenses(data);
    } catch (error) {
      setErrorMsg(error.message || "Failed to fetch expenses");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchAllExpenses();
  }, [user.id]);

  /* ---------------- Pagination ---------------- */
  const totalPages = Math.ceil(expenses.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentExpenses = expenses.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  /* ---------------- Handlers ---------------- */
  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function deleteExpense(id) {
    if (!window.confirm("Delete this expense?")) return;
    try {
      await remove(id);
      await fetchAllExpenses();
    } catch (error) {
      setErrorMsg(error.message);
    }
  }

  function openEditModal(expense) {
    setSelectedExpense(null);
    setEditExpense(expense);
    setFormData({
      name: expense.name,
      price: expense.price,
      category: expense.category,
      note: expense.note || "",
      recurring: expense.recurring,
      frequency: expense.frequency || "",
    });
  }

  async function handleUpdateSubmit() {
    try {
      setSaving(true);
      await update(editExpense.id, formData);
      await fetchAllExpenses();
      setEditExpense(null);
    } catch (error) {
      setErrorMsg(error.message || "Failed to update expense");
    } finally {
      setSaving(false);
    }
  }

  /* ---------------- UI States ---------------- */
  if (loading) {
    return <p className="text-center text-gray-500">Loading expenses...</p>;
  }

  if (errorMsg) {
    return <p className="text-center text-red-600 bg-red-50 p-3">{errorMsg}</p>;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-4">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">All Expenses</h2>

        <button
          onClick={() => downloadCSV(expenses)}
          className="px-4 py-2 bg-green-600 text-white text-sm rounded hover:bg-green-700"
        >
          Download CSV
        </button>
      </div>

      {/* Expense List */}
      <div className="border divide-y">
        {currentExpenses.map((expense) => (
          <div
            key={expense.id}
            className="flex justify-between items-center p-4 hover:bg-gray-50 cursor-pointer"
            onClick={() => setSelectedExpense(expense)}
          >
            <div>
              <p className="font-medium">{expense.name}</p>
              <p className="text-sm text-gray-500">
                {new Date(expense.created_at).toDateString()}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <span className="font-semibold text-green-600">
                ₹{expense.price}
              </span>

              <button
                className="text-blue-500 text-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  openEditModal(expense);
                }}
              >
                Edit
              </button>

              <button
                className="text-red-500 text-sm"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteExpense(expense.id);
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-3">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          className="px-3 py-1 border disabled:opacity-50"
        >
          Prev
        </button>

        <span>
          {currentPage} / {totalPages}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          className="px-3 py-1 border disabled:opacity-50"
        >
          Next
        </button>
      </div>

      {/* Modals */}
      {selectedExpense && (
        <ExpenseInfoModal
          selectedExpense={selectedExpense}
          setSelectedExpense={setSelectedExpense}
        />
      )}

      {editExpense && (
        <EditExpenseModal
          formData={formData}
          handleChange={handleChange}
          setEditExpense={setEditExpense}
          saving={saving}
          handleUpdateSubmit={handleUpdateSubmit}
        />
      )}
    </div>
  );
}
