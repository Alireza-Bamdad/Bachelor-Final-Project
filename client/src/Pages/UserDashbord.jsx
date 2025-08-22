import { useState } from "react";
import UserInfo from "../feature/user/UserInfo.jsx";
import UserAddress from "../feature/user/UserAddress.jsx";
import UserOrders from "../feature/user/UserOrders.jsx";

const UserDashbord = () => {
  const [tab, setTab] = useState("info"); // info | address | orders

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* هدر */}
      <header className="bg-white shadow rounded-lg p-4 text-center">
        <h1 className="text-2xl font-semibold text-gray-700">پنل کاربری</h1>
      </header>

      {/* تب‌ها */}
      <nav className="flex justify-center bg-white shadow rounded-lg overflow-hidden">
        <button
          className={`flex-1 py-2 text-gray-600 font-medium transition ${
            tab === "info" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
          }`}
          onClick={() => setTab("info")}
        >
          اطلاعات حساب
        </button>
        <button
          className={`flex-1 py-2 text-gray-600 font-medium transition ${
            tab === "address" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
          }`}
          onClick={() => setTab("address")}
        >
          آدرس‌ها
        </button>
        <button
          className={`flex-1 py-2 text-gray-600 font-medium transition ${
            tab === "orders" ? "bg-blue-600 text-white" : "hover:bg-gray-100"
          }`}
          onClick={() => setTab("orders")}
        >
          سفارشات
        </button>
      </nav>

      {/* محتوا */}
      <main className="bg-white shadow-lg rounded-lg p-6 min-h-[300px]">
        {tab === "info" && <UserInfo />}
        {tab === "address" && <UserAddress />}
        {tab === "orders" && <UserOrders />}
      </main>
    </div>
  );
};

export default UserDashbord;
