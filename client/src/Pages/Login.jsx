import { useState } from 'react';
import { login } from '../services/auth.jsx'; 
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import phoneVaidator from '../utils/phoneValidate.js';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Login = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // حالت نمایش رمز
  const navigate = useNavigate();
  const { setUser } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!phoneVaidator(phone)) return toast.error("فرمت شماره تلفن معتبر نیست");

    try {
      const data = await login(phone, password);
      toast.success(data?.data?.message);
      setUser(data?.data?.user);
      navigate('/');
    } catch (error) {
      const msg = error?.response?.data?.message;
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">وارد شوید</h2>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">شماره تلفن</label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="شماره تلفن"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-1">رمز عبور</label>
            <input
              type={showPassword ? "text" : "password"} // نمایش یا مخفی کردن رمز
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="رمز عبور"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {/* دکمه نمایش رمز */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <button
            type="submit"
            onClick={handleSubmit}
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
          >
            ورود
          </button>
        </form>

        <div className="flex justify-between mt-4 text-sm">
          <Link to="/register" className="text-blue-600 hover:underline">هنوز ثبت نام نکردی؟</Link>
          <Link to="/recovery-password" className="text-blue-600 hover:underline">رمزت رو فراموش کردی؟</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
