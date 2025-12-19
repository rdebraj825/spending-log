export default function ExpenseInfoModal({
  selectedExpense,
  setSelectedExpense,
}) {
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div className="bg-white  shadow-lg w-full max-w-md">
          {/* Header */}
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">Expense Details</h3>
          </div>

          {/* Body */}
          <div className="px-6 py-4 space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">Name</span>
              <span className="font-medium">{selectedExpense.name}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Category</span>
              <span className="capitalize">{selectedExpense.category}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Amount</span>
              <span className="font-semibold text-green-600">
                ₹{selectedExpense.price}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Recurring</span>
              <span>
                {selectedExpense.recurring ? (
                  <span className="px-2 py-1 text-xs bg-green-100 text-green-700 ">
                    Yes ({selectedExpense.frequency})
                  </span>
                ) : (
                  <span className="px-2 py-1 text-xs bg-gray-100 ">No</span>
                )}
              </span>
            </div>

            {selectedExpense.note && (
              <div>
                <p className="text-gray-500 text-sm mb-1">Note</p>
                <p className="text-sm bg-gray-50 p-2 ">
                  {selectedExpense.note}
                </p>
              </div>
            )}

            <p className="text-xs text-gray-400 mt-2">
              Created on {new Date(selectedExpense.created_at).toDateString()}
            </p>
          </div>

          {/* Footer */}
          <div className="px-6 py-4 border-t">
            <button
              onClick={() => setSelectedExpense(null)}
              className="w-full bg-gray-800 text-white py-2 "
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
