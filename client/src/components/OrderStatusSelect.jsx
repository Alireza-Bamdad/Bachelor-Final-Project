// src/components/OrderStatusSelect.jsx
const OPTIONS = [
  { value: "processing", label: "در حال پردازش" },
  { value: "paid", label: "پرداخت‌شده" },
  { value: "shipped", label: "ارسال‌شده" },
  { value: "delivered", label: "تحویل‌شده" },
  { value: "canceled", label: "لغوشده" },
];

export default function OrderStatusSelect({ value, onChange, disabled }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      disabled={disabled}
      className="border border-gray-300 rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
    >
      {OPTIONS.map((o) => (
        <option value={o.value} key={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}
