// src/pages/orders/MyOrders.jsx
import { useEffect, useState } from "react";
import { getMyOrders } from "../../services/orders";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import OrderStatusBadge from "../../components/OrderStatusBadge";

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const { success, data, pagination } = await getMyOrders({
        page,
        pageSize,
        status: status || undefined,
        from: from || undefined,
        to: to || undefined,
      });
      if (!success) throw new Error();
      setOrders(Array.isArray(data) ? data : []);
      if (pagination) {
        setTotalPages(pagination.totalPages || 1);
      }
    } catch (e) {
      toast.error("خطا در دریافت سفارش‌ها");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, status, from, to]);

  return (
    <div dir="rtl" className="container mx-auto p-4 sm:p-6">
      <Toaster position="top-center" />
      <h1 className="text-xl sm:text-2xl font-bold mb-4">سفارش‌های من</h1>

      {/* فیلترها */}
      <div className="mb-4 grid grid-cols-1 sm:grid-cols-4 gap-3">
        <select
          value={status}
          onChange={(e) => {
            setPage(1);
            setStatus(e.target.value);
          }}
          className="border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="">همه وضعیت‌ها</option>
          <option value="processing">در حال پردازش</option>
          <option value="paid">پرداخت‌شده</option>
          <option value="shipped">ارسال‌شده</option>
          <option value="delivered">تحویل‌شده</option>
          <option value="canceled">لغوشده</option>
        </select>

        <input
          type="date"
          value={from}
          onChange={(e) => {
            setPage(1);
            setFrom(e.target.value);
          }}
          className="border border-gray-300 rounded-lg px-3 py-2"
          placeholder="از تاریخ"
        />
        <input
          type="date"
          value={to}
          onChange={(e) => {
            setPage(1);
            setTo(e.target.value);
          }}
          className="border border-gray-300 rounded-lg px-3 py-2"
          placeholder="تا تاریخ"
        />
        <button
          onClick={() => {
            setFrom("");
            setTo("");
            setStatus("");
            setPage(1);
          }}
          className="border rounded-lg px-3 py-2 hover:bg-gray-50"
        >
          پاک‌سازی فیلتر
        </button>
      </div>

      {/* لیست */}
      {loading ? (
        <p className="text-center">در حال بارگذاری…</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-500">سفارشی یافت نشد.</p>
      ) : (
        <>
          {/* موبایل: کارت‌ها */}
          <div className="md:hidden space-y-3">
            {orders.map((o) => (
              <Link
                key={o.id}
                to={`/orders/${o.id}`}
                className="block rounded-xl border border-gray-200 p-3 hover:shadow-sm transition"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    #{o.id} • {new Date(o.order_date).toLocaleString("fa-IR")}
                  </span>
                  <OrderStatusBadge status={o.status} />
                </div>
                <div className="mt-2 text-sm">
                  مجموع: <span className="font-bold">{o.total_amount}</span>{" "}
                  تومان
                </div>
                <div className="mt-1 text-xs text-gray-600 line-clamp-1">
                  آدرس: {o.shipping_address}
                </div>
              </Link>
            ))}
          </div>

          {/* دسکتاپ: جدول */}
          <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-right">شناسه</th>
                  <th className="p-3 text-right">تاریخ</th>
                  <th className="p-3">مجموع</th>
                  <th className="p-3">وضعیت</th>
                  <th className="p-3">آدرس</th>
                  <th className="p-3">جزئیات</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.id} className="border-t">
                    <td className="p-3 text-right">#{o.id}</td>
                    <td className="p-3 text-right">
                      {new Date(o.order_date).toLocaleString("fa-IR")}
                    </td>
                    <td className="p-3 text-center">{o.total_amount} تومان</td>
                    <td className="p-3 text-center">
                      <OrderStatusBadge status={o.status} />
                    </td>
                    <td className="p-3 text-right">{o.shipping_address}</td>
                    <td className="p-3 text-center">
                      <Link
                        to={`/orders/${o.id}`}
                        className="text-indigo-600 hover:underline"
                      >
                        مشاهده
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* صفحه‌بندی */}
          <div className="mt-4 flex items-center justify-center gap-2">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              قبلی
            </button>
            <span className="text-sm">
              صفحه {page} از {totalPages}
            </span>
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages}
              className="px-3 py-1 border rounded disabled:opacity-50"
            >
              بعدی
            </button>
          </div>
        </>
      )}
    </div>
  );
}
