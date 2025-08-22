import toast from "react-hot-toast";
import { updatePassword } from "../../services/auth";
import { useState } from "react";
import { useNavigate } from "react-router";

const UpdatePassword = ({ token }) => {
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleUpdatePassword = async (e) => {
    e.preventDefault();
    if (!newPassword) return toast.error("لطفاً رمز عبور جدید را وارد کنید");

    try {
      setLoading(true);
      const data = await updatePassword(token, newPassword);
      toast.success(data?.data?.message);
      navigate("/login");
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در بروزرسانی رمز");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg max-w-md w-full p-6 mx-auto space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          رمز عبور جدید
        </label>
        <input
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="رمز عبور جدید"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        onClick={handleUpdatePassword}
        disabled={loading}
        className={`w-full py-2 rounded-lg text-white font-medium ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        } transition`}
      >
        {loading ? "درحال تایید..." : "تایید"}
      </button>
    </div>
  );
};

export default UpdatePassword;
