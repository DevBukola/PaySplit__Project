export const formatDate = (value) => {
  const date = new Date(value);
  if (isNaN(date)) return "N/A";
  return date.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

export const formatDateTime = (value) => {
  const date = new Date(value);
  if (isNaN(date)) return "N/A";
  return date.toLocaleString("en-NG", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};
