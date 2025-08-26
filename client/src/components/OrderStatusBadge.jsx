export default function OrderStatusBadge({ status }) {
  const map = {
    processing: "bg-amber-100 text-amber-700",
    paid: "bg-blue-100 text-blue-700",
    shipped: "bg-indigo-100 text-indigo-700",
    delivered: "bg-green-100 text-green-700",
    canceled: "bg-rose-100 text-rose-700",
  };
  const cls = map[status] || "bg-gray-100 text-gray-700";
  const label = {
    processing: "در حال پردازش",
    paid: "پرداخت‌شده",
    shipped: "ارسال‌شده",
    delivered: "تحویل‌شده",
    canceled: "لغوشده",
  }[status] || status;

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${cls}`}>
      {label}
    </span>
  );
}
