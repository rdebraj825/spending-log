function convertExpensesToCSV(expenses) {
  const headers = [
    "Name",
    "Category",
    "Price",
    "Recurring",
    "Frequency",
    "Note",
    "Created At",
  ];

  const rows = expenses.map((e) => [
    `"${e.name}"`,
    `"${e.category}"`,
    e.price,
    e.recurring ? "Yes" : "No",
    e.frequency || "",
    `"${e.note || ""}"`,
    new Date(e.created_at).toISOString(),
  ]);

  return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

export default function downloadCSV(expenses) {
  const csv = convertExpensesToCSV(expenses);

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "expenses.csv";
  document.body.appendChild(link);
  link.click();

  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
