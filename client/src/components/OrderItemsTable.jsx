// src/components/OrderItemsTable.jsx
export default function OrderItemsTable({ items = [] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-right">محصول</th>
            <th className="p-3">قیمت (زمان سفارش)</th>
            <th className="p-3">تعداد</th>
            <th className="p-3">جمع</th>
          </tr>
        </thead>
        <tbody>
          {items.map((it) => {
            const p = it.Product || {};
            const price = it.price_at_time ?? p.price ?? 0;
            const qty = it.quantity ?? 0;
            return (
              <tr key={it.id} className="border-t">
                <td className="p-3 text-right">
                  <div className="flex items-center gap-3">
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                    <span className="font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="p-3 text-center">{price} تومان</td>
                <td className="p-3 text-center">{qty}</td>
                <td className="p-3 text-center">{price * qty} تومان</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
