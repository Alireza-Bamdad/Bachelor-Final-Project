import OtpInput from 'react-otp-input';
import { registerOtpCheck } from '../../services/auth.jsx';
import toast from 'react-hot-toast';
import { useState } from 'react';

const CheackOtp = ({ otp, setOtp, phone, setStep, setSignupToken }) => {
  const [loading, setLoading] = useState(false);

  const handleCheckOtp = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const checkOtp = await registerOtpCheck(phone, otp);

      toast.success(checkOtp.message);
      setSignupToken(checkOtp.signupToken);
      setStep(3);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'خطا در بررسی کد تایید');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 max-w-md w-full mx-auto space-y-6">
      <div className="text-center">
        <h4 className="text-gray-700 font-medium mb-2">کد تایید</h4>
        <p className="text-sm text-gray-500 mb-4">کد ۶ رقمی ارسال شده به شماره {phone}</p>

        <OtpInput
          value={otp}
          onChange={setOtp}
          numInputs={6}
          renderSeparator={<span className="mx-2"></span>}
renderInput={(props) => <input {...props} />}
          containerStyle="flex justify-center"
        />
      </div>

      <button
        onClick={handleCheckOtp}
        disabled={loading}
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
