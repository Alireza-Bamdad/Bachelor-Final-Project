import { useEffect, useState } from "react";
import { getProfile, updateProfile } from '../../services/user';
import toast from "react-hot-toast";

export default function UserInfo() {
  const [loading, setLoading] = useState(true);

  const [updatedName, setUpdatedName] = useState('');
  const [updatedLastName, setUpdatedLastName] = useState('');
  const [updatedEmail, setUpdatedEmail] = useState('');
  const [updatedPhone, setUpdatedPhone] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await getProfile(); 
        setUpdatedName(data?.user?.first_name || "");
        setUpdatedLastName(data?.user?.last_name || "");
        setUpdatedEmail(data?.user?.email || "");
        setUpdatedPhone(data?.user?.phone || "");
      } catch (err) {
        console.error("Error fetching profile:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async () => {
    try {
      const res = await updateProfile({
        first_name: updatedName,
        last_name: updatedLastName,
        email: updatedEmail,
        phone: updatedPhone
      });
      toast.success("اطلاعات با موفقیت ذخیره شد ");
    } catch (err) {
      console.error("Error updating profile:", err);
      toast.error("خطا در ذخیره اطلاعات ");
    }
  };

  if (loading) return <p className="text-gray-500 text-center">در حال بارگذاری...</p>;

  return (
    <div className="bg-white shadow rounded-lg p-6 space-y-6">
      <h4 className="text-xl font-semibold text-gray-700">اطلاعات کاربر</h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-gray-600 mb-1">نام</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={updatedName}
            onChange={(e) => setUpdatedName(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-gray-600 mb-1">نام خانوادگی</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={updatedLastName}
            onChange={(e) => setUpdatedLastName(e.target.value)}
          />
        </div>
      </div>

      <div>
        <label className="block text-gray-600 mb-1">ایمیل</label>
        <input
          type="email"
          className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={updatedEmail}
          onChange={(e) => setUpdatedEmail(e.target.value)}
        />
      </div>

      <div>
        <label className="block text-gray-600 mb-1">شماره تلفن</label>
        <input
          type="text"
          className="w-full border border-gray-300 rounded-lg p-2 bg-gray-100 cursor-not-allowed"
          value={updatedPhone}
          readOnly
        />
        <p className="text-sm text-gray-500 mt-1">شماره تلفن غیرقابل تغییر است</p>
      </div>

      <button
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-lg transition"
        onClick={handleSubmit}
      >
        ثبت تغییرات
      </button>
    </div>
  );
}
