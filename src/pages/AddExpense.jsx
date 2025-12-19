import { useContext, useState } from "react";
import { create } from "../supabase/expense.service";
import { AuthContext } from "../context/AuthContext";

export default function AddExpense() {
  const { user } = useContext(AuthContext);
  const [formData, setFormData] = useState({
    name: "",
    note: "",
    category: "",
    price: "",
    recurring: false,
    frequency: null,
  });
  const [errorMsg, setErrorMsg] = useState();
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function validateForm() {
    if (!formData.name.trim()) {
      return "Expense name is required.";
    }

    if (formData.name.length < 3) {
      return "Expense name should be at least 3 characters.";
    }

    if (!formData.category) {
      return "Please select a category.";
    }

    if (!formData.price || Number(formData.price) <= 0) {
      return "Amount must be greater than 0.";
    }

    if (formData.recurring && !formData.frequency) {
      return "Please select a frequency for recurring expense.";
    }

    return null;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      setLoading(false);
      return;
    }

    let payload = null;
    if (!formData.recurring) {
      payload = {
        name: formData.name,
        note: formData.note,
        category: formData.category,
        price: Number(formData.price),
        recurring: false,
        user_id: user.id,
      };
    } else {
      payload = {
        ...formData,
        price: Number(formData.price),
        user_id: user.id,
      };
    }

    try {
      await create(payload);
      setFormData({
        name: "",
        note: "",
        category: "",
        price: "",
        recurring: false,
        frequency: null,
      });
    } catch (error) {
      setErrorMsg(error.message);
    } finally {
      setLoading(false);
    }
  }

  const inputBase =
    "mt-1 w-full  bg-white px-3 py-2 text-sm shadow-sm outline-none transition focus:shadow-md focus:ring-2 focus:ring-green-500";

  return (
    <div className="max-w-xl mx-auto">
      {/* Heading */}
      <h1 className="text-2xl font-bold text-gray-900">
        Add <span className="text-green-600">Expense</span>
      </h1>
      <p className="mt-1 text-sm text-gray-600">
        Log your spending to keep track of your finances
      </p>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-5 bg-gray-50 p-6 shadow-md"
      >
        {/* Expense Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Expense Name
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Grocery shopping"
            className={inputBase}
          />
        </div>

        {/* Note */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Note (optional)
          </label>
          <textarea
            name="note"
            rows={3}
            value={formData.note}
            onChange={handleChange}
            placeholder="Additional details..."
            className={`${inputBase} resize-none`}
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            name="category"
            required
            value={formData.category}
            onChange={handleChange}
            className={inputBase}
          >
            <option value="">Select category</option>
            <option value="food">Food & Groceries</option>
            <option value="rent">Rent / Housing</option>
            <option value="transport">Transport</option>
            <option value="utilities">Utilities</option>
            <option value="entertainment">Entertainment</option>
            <option value="health">Health</option>
            <option value="education">Education</option>
            <option value="shopping">Shopping</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Amount
          </label>
          <input
            type="number"
            name="price"
            required
            min="0"
            step="0.01"
            value={formData.price}
            onChange={handleChange}
            placeholder="₹ 0.00"
            className={inputBase}
          />
        </div>

        {/* Recurring Toggle */}
        <div className="flex items-center justify-between  bg-white px-4 py-3 shadow-sm">
          <div>
            <p className="text-sm font-medium text-gray-700">
              Recurring Expense
            </p>
            <p className="text-xs text-gray-500">
              Enable if this expense repeats
            </p>
          </div>

          <input
            type="checkbox"
            name="recurring"
            checked={formData.recurring}
            onChange={handleChange}
            className="h-5 w-5 accent-green-600"
          />
        </div>
        {/* Recurring Info Note */}
        {formData.recurring && (
          <div className=" bg-green-50 px-4 py-3 text-sm text-green-700 shadow-sm">
            ℹ️ This is a recurring expense.
            <span className="font-medium"> Add it only once</span> — it will be
            automatically included in your daily, weekly, monthly, or yearly
            totals.
          </div>
        )}

        {/* Frequency */}
        {formData.recurring && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Frequency
            </label>
            <select
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
              className={inputBase}
            >
              <option value="">Select Option</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        )}

        {/* Error Message */}
        {errorMsg && (
          <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 shadow-sm">
            {errorMsg}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2.5 text-sm font-medium text-white shadow-sm transition
    ${
      loading
        ? "bg-green-300 cursor-not-allowed"
        : "bg-green-600 hover:bg-green-700 hover:shadow-md"
    }
  `}
        >
          {loading ? "Adding..." : "Add Expense"}
        </button>
      </form>
    </div>
  );
}
