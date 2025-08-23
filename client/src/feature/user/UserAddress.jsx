import { useEffect, useState } from "react";
import {
  createAddress,
  getAllAddresses,
  deleteAddress,
  updateAddress,
} from "../../services/user";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

export default function AddressList() {
  const [addresses, setAddresses] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false); // 👈 کنترل نمایش فرم
  const [form, setForm] = useState({
    address: "",
    postal_code: "",
    unit: "",
    floor: "",
    description: "",
  });

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    const res = await getAllAddresses();
    setAddresses(res);
  };

  const handleSubmit = async () => {
    try {
      // 🔹 ولیدیشن آدرس
      if (!form.address) {
        toast.error("لطفاً آدرس را وارد کنید");
        return;
      }

      // 🔹 ولیدیشن کد پستی
      const postalRegex = /^[0-9]{10}$/;
      if (!postalRegex.test(form.postal_code)) {
        toast.error("کد پستی باید عددی و ۱۰ رقم باشد");
        return;
      }

      if (editingId) {
        await updateAddress(editingId, form);
        toast.success("آدرس با موفقیت ویرایش شد");
      } else {
        await createAddress(form);
        toast.success("آدرس با موفقیت اضافه شد");
      }

      setForm({ address: "", postal_code: "", unit: "", floor: "", description: "" });
      setEditingId(null);
      setShowForm(false); // بعد از ذخیره فرم بسته شود
      fetchAddresses();
    } catch (err) {
      toast.error("خطا در ذخیره آدرس");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteAddress(id);
      toast.success("آدرس حذف شد");
      fetchAddresses();
    } catch (err) {
      toast.error("خطا در حذف آدرس");
      console.error(err);
    }
  };

  const handleEdit = (addr) => {
    setEditingId(addr.id);
    setForm({
      address: addr.address || "",
      postal_code: addr.postal_code || "",
      unit: addr.unit || "",
      floor: addr.floor || "",
      description: addr.description || "",
    });
    setShowForm(true); // وقتی ویرایش می‌کنیم فرم باز شود
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h4 className="text-xl font-semibold">آدرس‌ها</h4>
        <Link to="/profile">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-6 ">
            <path
              fillRule="evenodd"
              d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z"
              clipRule="evenodd"
            />
          </svg>
        </Link>
      </div>

      {/* دکمه افزودن آدرس */}
      <button
        onClick={() => setShowForm(!showForm)}
        className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium transition"
      >
        {showForm ? "✖️ بستن فرم" : "➕ افزودن آدرس"}
      </button>

      {/* فرم افزودن / ویرایش آدرس */}
      {showForm && (
        <div className="space-y-4 border p-4 rounded-lg shadow-md">
          <div>
            <label className="block text-gray-600 mb-1">آدرس کامل *</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="آدرس"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-gray-600 mb-1">کد پستی *</label>
            <input
              type="text"
              maxLength="10"
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="کد پستی (۱۰ رقم)"
              value={form.postal_code}
              onChange={(e) =>
                setForm({ ...form, postal_code: e.target.value.replace(/\D/g, "") }) // فقط عدد
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-600 mb-1">واحد</label>
              <input
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="واحد"
                value={form.unit}
                onChange={(e) => setForm({ ...form, unit: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-gray-600 mb-1">طبقه</label>
              <input
                className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="طبقه"
                value={form.floor}
                onChange={(e) => setForm({ ...form, floor: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-600 mb-1">توضیحات</label>
            <input
              className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="توضیحات"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          <button
            className={`w-full py-2 rounded-lg text-white font-medium ${
              editingId ? "bg-yellow-500 hover:bg-yellow-600" : "bg-green-600 hover:bg-green-700"
            } transition`}
            onClick={handleSubmit}
          >
            {editingId ? "ثبت تغییرات" : "ثبت آدرس"}
          </button>
        </div>
      )}

      <ul className="space-y-3 mt-4">
        {addresses.map((addr) => (
          <li
            key={addr.id}
            className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 p-3 rounded-lg shadow-sm space-y-2 md:space-y-0 md:space-x-4"
          >
            <div className="flex-1 text-gray-700">
              {addr.address} <br /> 
              {`کد پستی : ${addr.postal_code}`} <br/>
              {addr.unit && ` واحد: ${addr.unit}`}
              {addr.floor && ` طبقه: ${addr.floor}`}<br/>
              {addr.description && ` توضیحات: ${addr.description}`}
            </div>

            <div className="flex space-x-2">
              <button
                className="text-yellow-600 hover:text-yellow-800 font-medium"
                onClick={() => handleEdit(addr)}
              >
                 ویرایش
              </button>
              <button
                className="text-red-600 hover:text-red-800 font-medium"
                onClick={() => handleDelete(addr.id)}
              >
                 حذف
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
