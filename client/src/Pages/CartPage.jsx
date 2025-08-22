// src/pages/CartPage.jsx
import { useEffect, useState } from "react";
import { getCart, updateCart, removeToCart } from "../services/cart";
import { checkout } from "../services/checkout";
import { useAuth } from "../context/AuthContext";

export default function CartPage() {
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState("");
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const {user} = useAuth();

  const fetchCart = async () => {
    try {
      const res = await getCart();
      if (res.success) {
        setCart(res.cartItems);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const handleRemove = async (id) => {
    await removeToCart(id);
    fetchCart();
  };

  const handleQuantityChange = async (id, newQuantity) => {
    if (newQuantity < 1) return;
    await updateCart(id, newQuantity);
    fetchCart();
  };

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.quantity * (item.Product?.price || 0),
    0
  );

  const handleCheckout = async () => {
    if(!user){
      alert("لطفا وارد شوید");
      return;
    }
    if (!address) {
      alert("لطفاً آدرس خود را وارد کنید!");
      return;
    }

    setCheckoutLoading(true);
    try {
      const res = await checkout(user.id ,address);
      console.log(res)

      if (res.data.success) {
        alert("سفارش شما با موفقیت ثبت شد!");
        setCart([]); 
        setAddress("");
      } else {
        alert("خطا در ثبت سفارش!");
      }
    } catch (err) {
      console.error(err);
      alert("خطا در اتصال به سرور");
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) return <p className="text-center mt-10">در حال بارگذاری...</p>;

  return (
    <div className="container mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4">🛒 سبد خرید</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">سبد خرید شما خالی است.</p>
      ) : (
        <>
          <table className="min-w-full border border-gray-300 mb-6">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-3 border-b">تصویر</th>
                <th className="p-3 border-b">نام محصول</th>
                <th className="p-3 border-b">قیمت</th>
                <th className="p-3 border-b">تعداد</th>
                <th className="p-3 border-b">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id} className="text-center">
                  <td className="p-3 border-b">
                    <img
                      src={item.Product?.image}
                      alt={item.Product?.name}
                      className="w-16 h-16 object-cover mx-auto"
                    />
                  </td>
                  <td className="p-3 border-b">{item.Product?.name}</td>
                  <td className="p-3 border-b">{item.Product?.price} تومان</td>
                  <td className="p-3 border-b flex justify-center items-center gap-2">
                    <button
                      className="bg-gray-200 px-2 rounded"
                      onClick={() =>
                        handleQuantityChange(item.product_id, item.quantity - 1)
                      }
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="bg-gray-200 px-2 rounded"
                      onClick={() =>
                        handleQuantityChange(item.product_id, item.quantity + 1)
                      }
                    >
                      +
                    </button>
                  </td>
                  <td className="p-3 border-b">
                    <button
                      className="bg-red-500 text-white px-4 py-1 rounded"
                      onClick={() => handleRemove(item.product_id)}
                    >
                      حذف
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mb-4">
            <h3 className="text-lg font-semibold mb-2">آدرس تحویل:</h3>
            <input
              type="text"
              className="w-full border border-gray-300 rounded p-2"
              placeholder="آدرس خود را وارد کنید"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">مجموع: {totalPrice} تومان</h3>
            <button
              onClick={handleCheckout}
              disabled={checkoutLoading}
              className="bg-green-500 text-white px-6 py-2 rounded hover:bg-green-600 disabled:bg-gray-300"
            >
              {checkoutLoading ? "در حال پردازش..." : "تسویه حساب"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
