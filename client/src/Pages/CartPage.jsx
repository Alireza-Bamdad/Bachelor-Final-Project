import { useEffect, useState } from "react";
import { getCart, updateCart, removeFromCart } from "../services/cart";
import { getAddressById } from "../services/user";
import { checkout } from "../services/checkout";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";
import toast, { Toaster } from "react-hot-toast";
import {toPersianNumber , formatNumber} from '../utils/number'

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(false);
  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const { user } = useAuth();

  const fetchCart = async () => {
    if (user) {
      try {
        setLoading(true);
        const res = await getCart();
        if (res?.success && Array.isArray(res.cartItems)) {
          setCart(res.cartItems);
        } else if (Array.isArray(res)) {
          setCart(res);
        } else if (Array.isArray(res?.data)) {
          setCart(res.data);
        } else {
          setCart([]);
        }
      } catch (err) {
        console.error("Error fetching cart:", err);
      } finally {
        setLoading(false);
      }
    }
  };

  const fetchAddress = async () => {
    if (!user?.id) return;
    try {
      const res = await getAddressById(user.id);
      const list = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
      setAddresses(list);
      if (list.length > 0) {
        setSelectedAddress(String(list[0].id));
      } else {
        setSelectedAddress("");
      }
    } catch (err) {
      console.error("Error fetching address:", err);
      setAddresses([]);
      setSelectedAddress("");
    }
  };

  useEffect(() => {
    fetchCart();
    fetchAddress();
  }, [user]);

  const handleRemove = async (id) => {
    await removeFromCart(id);
    toast.success("محصول حذف شد");
    fetchCart();
  };

  const handleQuantityChange = async (id, newQuantity) => {
    if (newQuantity < 1) {
      await removeFromCart(id);
      toast.success("محصول حذف شد");
      fetchCart();
      return;
    }
    await updateCart(id, newQuantity);
    fetchCart();
  };

  const totalPrice = cart.reduce(
    (sum, item) =>
      sum +
      (item.quantity || item.qty || 0) * (item.Product?.price || item.price || 0),
    0
  );

  const handleCheckout = async () => {
    if (!user) {
      toast.error("لطفاً وارد شوید");
      return;
    }
    if (!selectedAddress) {
      toast.error("آدرسی موجود نیست یا انتخاب نشده است. لطفاً آدرس خود را ثبت/انتخاب کنید.");
      return;
    }

    setCheckoutLoading(true);
    try {
      const res = await checkout(user.id, selectedAddress);
      if (res?.data?.success || res?.success) {
        toast.success("سفارش شما با موفقیت ثبت شد!");
        setCart([]);
      } else {
        toast.error("خطا در ثبت سفارش!");
      }
    } catch (err) {
      console.error(err);
      toast.error("خطا در اتصال به سرور");
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) {
    return (
      <div dir="rtl" className="container mx-auto p-6">
        <Toaster position="top-center" />
        <p className="text-center mt-10">در حال بارگذاری...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div dir="rtl" className="container mx-auto p-6">
        <Toaster position="top-center" />
        <div className="max-w-xl mx-auto bg-amber-50 border border-amber-200 rounded-xl p-6 text-amber-800">
          <h2 className="text-lg font-bold mb-2">وارد نشدید</h2>
          <p className="mb-4 text-sm">
            برای مشاهده و مدیریت سبد خرید، لطفاً ابتدا وارد حساب کاربری خود شوید.
          </p>
          <div className="flex gap-3">
            <Link
              to="/login?redirect=/cart"
              className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition-colors"
            >
              ورود
            </Link>
            <Link
              to="/register?redirect=/cart"
              className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 transition-colors"
            >
              ثبت‌نام
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div dir="rtl" className="container mx-auto p-4 sm:p-6">
      <Toaster position="top-center" />
      <h2 className="text-xl sm:text-2xl font-bold mb-4">🛒 سبد خرید</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">سبد خرید شما خالی است.</p>
      ) : (
        <>
          <div className="md:hidden space-y-3">
            {cart.map((item) => {
              const product = item.Product || item.product || {};
              const img = product.image_url || product.image || "";
              const name = product.name || "—";
              const price = product.price || 0;
              const qty = item.quantity ?? item.qty ?? 1;

              return (
                <div
                  key={item.id || item.product_id}
                  className="rounded-xl border border-gray-200 p-3 flex gap-3"
                >
                  <img
                    src={img}
                    alt={name}
                    className="w-20 h-20 rounded-lg object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-medium text-sm">{name}</h3>
                      <button
                        className="text-red-600 text-sm"
                        onClick={() => handleRemove(item.product_id ?? product.id)}
                      >
                        حذف
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          className="bg-gray-200 w-7 h-7 rounded"
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id ?? product.id,
                              qty - 1
                            )
                          }
                        >
                          −
                        </button>
                        <span className="min-w-6 text-center">{qty}</span>
                        <button
                          className="bg-gray-200 w-7 h-7 rounded"
                          onClick={() =>
                            handleQuantityChange(
                              item.product_id ?? product.id,
                              qty + 1
                            )
                          }
                        >
                          +
                        </button>
                      </div>
                      <div className="text-sm font-semibold">
                        {toPersianNumber(formatNumber(price))} <span className="text-xs text-gray-600">تومان</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="hidden md:block">
            <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-50">
                <tr className="text-sm">
                  <th className="p-3 border-b text-right">تصویر</th>
                  <th className="p-3 border-b text-right">نام محصول</th>
                  <th className="p-3 border-b">قیمت</th>
                  <th className="p-3 border-b">تعداد</th>
                  <th className="p-3 border-b">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => {
                  const product = item.Product || item.product || {};
                  const img = product.image_url || product.image || "";
                  const name = product.name || "—";
                  const price = product.price || 0;
                  const qty = item.quantity ?? item.qty ?? 1;

                  return (
                    <tr key={item.id || item.product_id} className="text-center">
                      <td className="p-3 border-b">
                        <img
                          src={img}
                          alt={name}
                          className="w-16 h-16 object-cover mx-auto rounded"
                        />
                      </td>
                      <td className="p-3 border-b text-right">{name}</td>
                      <td className="p-3 border-b">{price} تومان</td>
                      <td className="p-3 border-b">
                        <div className="flex justify-center items-center gap-2">
                          <button
                            className="bg-gray-200 w-8 h-8 rounded"
                            onClick={() =>
                              handleQuantityChange(
                                item.product_id ?? product.id,
                                qty - 1
                              )
                            }
                          >
                            −
                          </button>
                          <span>{qty}</span>
                          <button
                            className="bg-gray-200 w-8 h-8 rounded"
                            onClick={() =>
                              handleQuantityChange(
                                item.product_id ?? product.id,
                                qty + 1
                              )
                            }
                          >
                            +
                          </button>
                        </div>
                      </td>
                      <td className="p-3 border-b">
                        <button
                          className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
                          onClick={() => handleRemove(item.product_id ?? product.id)}
                        >
                          حذف
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <h3 className="text-base font-semibold mb-2">آدرس تحویل</h3>

              {addresses.length > 0 ? (
                <select
                  value={selectedAddress}
                  onChange={(e) => setSelectedAddress(e.target.value)}
                  className="w-full border border-gray-300 rounded p-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {addresses.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.title || a.address}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-amber-800">
                  <p className="mb-2">هیچ آدرسی ثبت نشده است.</p>
                  <Link
                    to="/profile/address"
                    className="text-indigo-600 hover:underline text-sm"
                  >
                    ثبت آدرس جدید
                  </Link>
                </div>
              )}
            </div>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">مجموع</span>
                <span className="text-lg font-bold">
                  {toPersianNumber(formatNumber(totalPrice))}{" "}
                  <span className="text-sm font-normal text-gray-600">تومان</span>
                </span>
              </div>
              <button
                onClick={handleCheckout}
                disabled={checkoutLoading}
                className="w-full bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:bg-gray-300"
              >
                {checkoutLoading ? "در حال پردازش..." : "تسویه حساب"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
