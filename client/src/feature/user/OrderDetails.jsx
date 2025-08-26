// src/pages/orders/OrderDetails.jsx
import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { getOrderById } from "../../services/orders";
import { Toaster, toast } from "react-hot-toast";
import OrderStatusBadge from "../../components/OrderStatusBadge";
import OrderItemsTable from "../../components/OrderItemsTable";

export default function OrderDetails() {
  const { id } = useParams();
  const nav = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchOrder = async () => {
    try {
      setLoading(true);
      const { success, data, message } = await getOrderById(id);
      if (!success) {
        toast.error(message || "خطا در دریافت سفارش");
        nav("/orders");
        return;
      }
      setOrder(data);
    } catch (e) {
      toast.error("خطا در دریافت سفارش");
      nav("/orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrder();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (loading) {
    return (
      <div dir="rtl" className="container mx-auto p-6">
        <Toaster />
        <p>در حال بارگذاری…</p>
      </div>
    );
  }

  if (!order) return null;

  return (
    <div dir="rtl" className="container mx-auto p-4 sm:p-6 space-y-4">
      <Toaster />
      <div className="flex items-center justify-between">
        <h1 className="text-xl sm:text-2xl font-bold">سفارش #{order.id}</h1>
        <OrderStatusBadge status={order.status} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-3">
          <OrderItemsTable items={order.OrderItems || order.orderItems || []} />
        </div>

        <div className="bg-gray-50 rounded-xl border p-4 space-y-3">
          <div className="text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">تاریخ:</span>
              <span>
                {new Date(order.order_date).toLocaleString("fa-IR")}
              </span>
            </div>
            <div className="flex items-center justify-between mt-1">
              <span className="text-gray-600">مجموع:</span>
              <span className="font-bold">{order.total_amount} تومان</span>
            </div>
            <div className="mt-2">
              <div className="text-gray-600 mb-1">آدرس:</div>
              <div className="text-sm">{order.shipping_address}</div>
            </div>
            {order.User && (
              <div className="mt-2 border-t pt-2">
                <div className="text-gray-600 mb-1">کاربر:</div>
                <div className="text-sm">
                  {order.User.name} — {order.User.email}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/orders"
            className="inline-block text-indigo-600 hover:underline text-sm"
          >
            بازگشت به سفارش‌ها
          </Link>
        </div>
      </div>
    </div>
  );
}
