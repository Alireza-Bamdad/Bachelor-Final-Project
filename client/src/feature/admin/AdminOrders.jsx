// src/pages/admin/AdminOrders.jsx
import { useEffect, useState } from "react";
import { adminListOrders, adminUpdateOrderStatus } from "../../services/orders";
import { Link } from "react-router-dom";
import { Toaster, toast } from "react-hot-toast";
import OrderStatusBadge from "../../components/OrderStatusBadge";
import OrderStatusSelect from "../../components/OrderStatusSelect";
import { useAuth } from "../../context/AuthContext";

export default function AdminOrders() {
  const { user } = useAuth();
  const isAdmin = user?.role === "admin";

  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("");
  const [userId, setUserId] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [totalPages, setTotalPages] = useState(1);
  const [savingId, setSavingId] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    if (!isAdmin) return;
    try {
      setLoading(true);
      const { success, data, pagination } = await adminListOrders({
        page,
        pageSize,
        status: status || undefined,
        user_id: userId || undefined,
        from: from || undefined,
        to: to || undefined,
      });
      if (!success) throw new Error();
      setOrders(Array.isArray(data) ? data : []);
      setTotalPages(pagination?.totalPages || 1);
    } catch (e) {
      toast.error("خطا در دریافت سفارش‌ها");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, status, userId, from, to]);

  const updateStatus = async (id, newStatus) => {
    try {
      setSavingId(id);
      const { success } = await adminUpdateOrderStatus(id, newStatus);
      if (!success) throw new Error();
      toast.success("وضعیت سفارش به‌روزرسانی شد");
      fetchOrders();
    } catch {
      toast.error("به‌روزرسانی وضعیت ناموفق بود");
    } finally {
      setSavingId(null);
    }
  };

  if (!isAdmin) {
    return (
      <div dir="rtl" className="container mx-auto p-6">
        <Toaster position="top-center" />
        <div className="max-w-xl mx-auto bg-rose-50 border border-rose-200 rounded-xl p-6 text-rose-800">
          دسترسی ادمین لازم است.
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="container mx-auto p-4 sm:p-6">
      <Toaster position="top-center" />
      <h1 className="text-xl sm:text-2xl font-bold mb-4">مدیریت سفارش‌ها</h1>

      {/* فیلترها */}
      <div className="mb-4 grid grid-cols-1 md:grid-cols-6 gap-3">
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
          type="number"
          min="1"
          value={userId}
          onChange={(e) => {
            setPage(1);
            setUserId(e.target.value);
          }}
          className="border border-gray-300 rounded-lg px-3 py-2"
          placeholder="کاربر (ID)"
        />
        <input
          type="date"
          value={from}
          onChange={(e) => {
            setPage(1);
            setFrom(e.target.value);
          }}
          className="border border-gray-300 rounded-lg px-3 py-2"
        />
        <input
          type="date"
          value={to}
          onChange={(e) => {
            setPage(1);
            setTo(e.target.value);
          }}
          className="border border-gray-300 rounded-lg px-3 py-2"
        />

        <button
          onClick={() => {
            setStatus("");
            setUserId("");
            setFrom("");
            setTo("");
            setPage(1);
          }}
          className="border rounded-lg px-3 py-2 hover:bg-gray-50"
        >
          پاک‌سازی
        </button>
      </div>

      {/* جدول */}
      {loading ? (
        <p className="text-center">در حال بارگذاری…</p>
      ) : orders.length === 0 ? (
        <p className="text-gray-500">سفارشی یافت نشد.</p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="min-w-full text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-3 text-right">شناسه</th>
                  <th className="p-3 text-right">کاربر</th>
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
                      {o.User?.name} <span className="text-gray-500">({o.User?.email})</span>
                    </td>
                    <td className="p-3 text-right">
                      {new Date(o.order_date).toLocaleString("fa-IR")}
                    </td>
                    <td className="p-3 text-center">{o.total_amount} تومان</td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <OrderStatusBadge status={o.status} />
                        <OrderStatusSelect
                          value={o.status}
                          onChange={(v) => updateStatus(o.id, v)}
                          disabled={savingId === o.id}
                        />
                      </div>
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
