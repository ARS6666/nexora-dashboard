
export const exportCSV = (filename, rows, columns) => {
  if (!rows || rows.length === 0) {
    alert("No data available to export.");
    return;
  }

  const headers = columns.map((column) => column.label);

  const escapeCSV = (value) => {
    if (value === null || value === undefined) return "";

    const text = String(value).replace(/"/g, '""');

    return `"${text}"`;
  };

  const csvRows = [
    headers.map(escapeCSV).join(","),
    ...rows.map((row) =>
      columns
        .map((column) => escapeCSV(row[column.key]))
        .join(",")
    ),
  ];

  // BOM for correct Excel UTF-8 encoding
  const csvContent = "\uFEFF" + csvRows.join("\r\n");

  const blob = new Blob([csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename.endsWith(".csv")
    ? filename
    : `${filename}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
};
