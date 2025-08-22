import { useState } from "react";
import { forgotPassword } from "../../services/auth";
import phoneVaidator from "../../utils/phoneValidate";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const ForgetPassword = ({ phone, setPhone, setStep }) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!phoneVaidator(phone)) return toast.error("فرمت شماره تلفن صحیح نمی‌باشد");

    try {
      setLoading(true);
      const data = await forgotPassword(phone);
      toast.success(data?.data?.message);
      setStep(2); // مرحله بعد: تایید OTP
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در ارسال OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          شماره تلفن
        </label>
        <input
          type="text"
          name="phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="شماره تلفن"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <button
        type="submit"
        onClick={handleSubmit}
        disabled={loading}
        className={`w-full py-2 rounded-lg text-white ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        } transition`}
      >
        {loading ? "درحال ارسال..." : "ارسال"}
      </button>

      <div className="text-center mt-2">
        <Link to="/login" className="text-blue-600 hover:underline text-sm">
          بازگشت به صفحه ورود؟
        </Link>
      </div>
    </form>
  );
};

export default ForgetPassword;
