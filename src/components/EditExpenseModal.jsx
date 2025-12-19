export default function EditExpenseModal({
  formData,
  handleChange,
  setEditExpense,
  saving,
  handleUpdateSubmit,
}) {
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white  shadow-lg w-full max-w-lg">
          {/* Header */}
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">Edit Expense</h3>
          </div>

          {/* Body */}
          <div className="px-6 py-4 space-y-4 max-h-[70vh] overflow-y-auto">
            <div>
              <label className="text-sm text-gray-600">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border  p-2 mt-1 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Amount</label>
              <input
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="w-full border  p-2 mt-1 focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">Category</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border  p-2 mt-1"
              >
                <option value="">Select category</option>
                {[
                  "food",
                  "rent",
                  "transport",
                  "utilities",
                  "entertainment",
                  "health",
                  "education",
                  "shopping",
                  "other",
                ].map((c) => (
                  <option key={c} value={c}>
                    {c.charAt(0).toUpperCase() + c.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                name="recurring"
                checked={formData.recurring}
                onChange={handleChange}
              />
              <label className="text-sm">Recurring Expense</label>
            </div>

            {formData.recurring && (
              <div>
                <label className="text-sm text-gray-600">Frequency</label>
                <select
                  name="frequency"
                  value={formData.frequency}
                  onChange={handleChange}
                  className="w-full border  p-2 mt-1"
                >
                  <option value="">Select frequency</option>
                  <option value="daily">Daily</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>
            )}

            <div>
              <label className="text-sm text-gray-600">Note</label>
              <textarea
                name="note"
                value={formData.note}
                onChange={handleChange}
                className="w-full border  p-2 mt-1"
                rows={3}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t flex justify-end gap-3">
            <button
              onClick={() => setEditExpense(null)}
              className="px-4 py-2 border "
            >
              Cancel
            </button>

            <button
              onClick={handleUpdateSubmit}
              disabled={saving}
              className="px-4 py-2 bg-green-600 text-white  disabled:opacity-60"
            >
              {saving ? "Saving..." : "Update"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
