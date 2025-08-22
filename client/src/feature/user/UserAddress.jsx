import { useEffect, useState } from "react";
import {
  createAddress,
  getAllAddresses,
  deleteAddress,
  updateAddress,
} from "../../services/user";
import toast from "react-hot-toast";

export default function AddressList() {
  const [addresses, setAddresses] = useState([]);
  const [editingId, setEditingId] = useState(null);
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
      if (!form.address || !form.postal_code) {
        toast.error("لطفاً فیلدهای ضروری را پر کنید");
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
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 space-y-6">
      <h4 className="text-xl font-semibold text-gray-700">مدیریت آدرس‌ها</h4>

      {/* فرم افزودن/ویرایش */}
      <div className="space-y-4">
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
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="کد پستی"
            value={form.postal_code}
            onChange={(e) => setForm({ ...form, postal_code: e.target.value })}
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
            editingId ? "bg-yellow-500 hover:bg-yellow-600" : "bg-blue-600 hover:bg-blue-700"
          } transition`}
          onClick={handleSubmit}
        >
          {editingId ? "ثبت تغییرات" : "➕ افزودن آدرس"}
        </button>
      </div>

      {/* لیست آدرس‌ها */}
      <ul className="space-y-3 mt-4">
        {addresses.map((addr) => (
          <li
            key={addr.id}
            className="flex flex-col md:flex-row justify-between items-start md:items-center bg-gray-50 p-3 rounded-lg shadow-sm space-y-2 md:space-y-0 md:space-x-4"
          >
            <div className="flex-1 text-gray-700">
              {addr.address} - {addr.postal_code}
              {addr.unit && `، واحد: ${addr.unit}`}
              {addr.floor && `، طبقه: ${addr.floor}`}
              {addr.description && `، توضیحات: ${addr.description}`}
            </div>

            <div className="flex space-x-2">
              <button
                className="text-yellow-600 hover:text-yellow-800 font-medium"
                onClick={() => handleEdit(addr)}
              >
                ✏️ ویرایش
              </button>
              <button
                className="text-red-600 hover:text-red-800 font-medium"
                onClick={() => handleDelete(addr.id)}
              >
                🗑 حذف
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
