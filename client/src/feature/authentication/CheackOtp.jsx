import OtpInput from "react-otp-input";
import { registerOtpCheck , registerOtpBegin } from "../../services/auth.jsx";
import toast from "react-hot-toast";
import { useState, useEffect } from "react";
import { FaArrowLeft } from "react-icons/fa";

const CheackOtp = ({ otp, setOtp, phone, setStep, setSignupToken , handleBack }) => {
  const [loading, setLoading] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); 

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const m = String(Math.floor(seconds / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${m}:${s}`;
  };

  const handleCheckOtp = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const checkOtp = await registerOtpCheck(phone, otp);

      toast.success(checkOtp.message);
      setSignupToken(checkOtp.signupToken);
      setStep(3);
    } catch (error) {
      toast.error(error?.response?.data?.message || "خطا در بررسی کد تایید");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp =  async () => {
    const sendOtp = await registerOtpBegin(phone);
    
    toast.success("کد جدید ارسال شد");
    setTimeLeft(120); 
  };

  return (
    <div className="rounded-lg p-6 max-w-md w-full mx-auto space-y-6">
      <div className="text-center">
        <button onClick={handleBack} className="absolute left-15 ">
            <FaArrowLeft className=" text-blue-600 hover:text-blue-800 transition" /> 
        </button>
        <h4 className="font-medium mb-2">کد تایید</h4>
        <p className="text-sm text-gray-500 mb-4">
          کد ۶ رقمی ارسال شده به شماره {phone}
        </p>

        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span className="mx-1"></span>}
          renderInput={(props) => <input {...props} />}
          containerStyle="flex justify-center flex-row-reverse"
          inputStyle="bg-gray-700 rounded !w-8 p-2 outline-none text-center"
        />
      </div>

      {timeLeft > 0 ? (
        <div className="text-center text-sm text-gray-600">
          تا ارسال مجدد کد: <span className="font-bold">{formatTime(timeLeft)}</span>
        </div>
      ) : (
        <button
          onClick={handleResendOtp}
          className="w-full py-2 rounded-lg text-white font-medium bg-green-600 hover:bg-green-700 transition"
        >
          ارسال مجدد کد
        </button>
      )}

      <button
        onClick={handleCheckOtp}
        disabled={loading || timeLeft <= 0}
        className={`w-full py-2 rounded-lg text-white font-medium ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        } transition`}
      >
        {loading ? "درحال ارسال..." : "ارسال کد تایید"}
      </button>
    </div>
  );
};

export default CheackOtp;
