import { registerOtpBegin } from '../../services/auth.jsx';
import toast from 'react-hot-toast';
import phoneVaidator from '../../utils/phoneValidate.js';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const SendOtp = ({ setPhone, phone, setStep }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (!phoneVaidator(phone)) return toast.error('شماره نامعتبر');

    try {
      setLoading(true);
      const sendOtp = await registerOtpBegin(phone);

      if (sendOtp.exists) {
        toast.error('شما قبلا با این شماره ثبت نام کرده‌اید، لطفا وارد شوید.');
        navigate('/login');
        return;
      }

      toast.success(`کد به شماره تلفن ${phone} ارسال شد`);
      setStep(2);
    } catch (error) {
      toast.error(error?.response?.data?.message || 'خطا در ارسال کد');
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6 space-y-6 w-full max-w-md mx-auto">
      <div>
        <label className="block mb-2 text-gray-700 font-medium">شماره تلفن</label>
        <input
          type="text"
          name="phone"
          placeholder="شماره تلفن..."
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        />
      </div>

      <button
        onClick={handleSendOtp}
        disabled={loading}
        className={`w-full py-2 rounded-lg text-white font-medium ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        } transition`}
      >
        {loading ? "در حال ارسال کد..." : "ارسال کد"}
      </button>
    </div>
  );
};

export default SendOtp;
