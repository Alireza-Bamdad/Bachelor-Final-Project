import OtpInput from 'react-otp-input';
import { verifyOtp } from '../../services/auth.jsx';
import toast from 'react-hot-toast';
import { useState } from 'react';
import { FaArrowLeft } from "react-icons/fa";

const VerifyOtp = ({ phone, otp, setOtp, setStep, setToken, handleBack }) => {
  const [loading, setLoading] = useState(false);

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const data = await verifyOtp(phone, otp);
      toast.success(data?.data?.message);
      setToken(data?.data?.token);
      setStep(3); // مرحله بعد: بروزرسانی رمز
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در تایید کد");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg max-w-md w-full p-6 mx-auto space-y-6">
      {/* هدر فرم */}
      <div className="flex justify-between items-center text-sm text-gray-600">
        <p>کد تایید به شماره <span className="font-semibold">{phone}</span> ارسال شد.</p>
        <button
          onClick={handleBack}
          className="flex items-center text-blue-600 hover:text-blue-800 transition"
        >
          <FaArrowLeft className="ml-1" /> مرحله قبل
        </button>
      </div>

      {/* فیلد OTP */}
      <div className="text-center">
        <p className="mb-4 text-gray-700 font-medium">کد تایید را وارد کنید</p>
        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span className="mx-2"></span>}
        renderInput={(props) => <input {...props} />}
          containerStyle="flex justify-center"
          inputStyle='w-10 flex-row-reverse  bg-gray-200 rounded-lg'
        />
      </div>

      {/* دکمه ارسال */}
      <button
        onClick={handleVerifyOtp}
        disabled={loading}
        className={`w-full py-2 rounded-lg text-white font-medium ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        } transition`}
      >
        {loading ? "درحال ارسال..." : "ارسال کد تایید"}
      </button>

      {/* راهنمای کوتاه */}
      <p className="text-xs text-gray-500 text-center">
        در صورت عدم دریافت کد، لطفاً دوباره تلاش کنید.
      </p>
    </div>
  );
};

export default VerifyOtp;
