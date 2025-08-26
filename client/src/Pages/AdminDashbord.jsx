import { useState } from "react";
import CategoryManager from "../feature/admin/CategoryManager";
import ProductManager from "../feature/admin/ProductManager";
import UserManager from "../feature/admin/UserManager";
import AdminOrders from "../feature/admin/AdminOrders";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("products");

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-6">پنل مدیریت</h1>

      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setActiveTab("products")}
          className={`px-4 py-2 rounded ${
            activeTab === "products"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          محصولات
        </button>
        <button
          onClick={() => setActiveTab("categories")}
          className={`px-4 py-2 rounded ${
            activeTab === "categories"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          دسته‌بندی‌ها
        </button>
        <button
          onClick={() => setActiveTab("users")}
          className={`px-4 py-2 rounded ${
            activeTab === "users"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          کاربران
        </button>
                <button
          onClick={() => setActiveTab("orders")}
          className={`px-4 py-2 rounded ${
            activeTab === "users"
              ? "bg-blue-600 text-white"
              : "bg-gray-200 text-gray-800 hover:bg-gray-300"
          }`}
        >
          سفارشات
        </button>
      </div>

      <div>
        {activeTab === "products" && <ProductManager />}
        {activeTab === "categories" && <CategoryManager />}
        {activeTab === "users" && <UserManager />}
        {activeTab === "orders" && <AdminOrders />}
      </div>
    </div>
  );
}
