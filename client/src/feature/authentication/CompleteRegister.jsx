import { useState } from "react";
import { registerOtpComplete } from "../../services/auth";
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";


const CompleteRegister = ({ signupToken , handleBack }) => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    password: "",
    first_name: "",
    last_name: "",
  });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.password || form.password.length < 6) {
      toast.error("رمز عبور باید حداقل 6 کاراکتر باشد.");
      return;
    }

    try {
      setLoading(true);
      const data = await registerOtpComplete(signupToken, {
        password: form.password,
        first_name: form.first_name?.trim() || "",
        last_name: form.last_name?.trim() || "",
      });

      toast.success(data?.message);
      if (data?.token) localStorage.setItem("auth_token", data.token);

      navigate('/login');
      setForm({ password: "", first_name: "", last_name: "" });
    } catch (e) {
      const msg =
        e?.response?.data?.message ||
        e?.message ||
        "خطا در تکمیل ثبت‌نام. دوباره تلاش کنید.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className=" rounded-lg p-6 size-full   space-y-5" onSubmit={handleSubmit}>
      <h4 className="text-center font-semibold text-lg">تکمیل اطلاعات</h4>
      <button onClick={handleBack} className="absolute left-15 top-48 ">
          <FaArrowLeft className=" text-blue-600 hover:text-blue-800 transition" /> 
      </button>
      <input
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        type="text"
        name="first_name"
        placeholder="نام"
        value={form.first_name}
        onChange={handleChange}
      />

      <input
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
        type="text"
        name="last_name"
        placeholder="نام خانوادگی"
        value={form.last_name}
        onChange={handleChange}
      />

      <div className="relative">
        <input
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
          type={showPass ? "text" : "password"}
          name="password"
          placeholder="رمز عبور (حداقل ۶ کاراکتر)"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
        />
        <span
          className="absolute inset-y-0 left-2 flex items-center text-gray-500 cursor-pointer"
          onClick={() => setShowPass((s) => !s)}
        >
          {showPass ? <FaEyeSlash /> : <FaEye />}
        </span>
      </div>

      <button
        className={`w-full py-2 rounded-lg text-white font-medium ${
          loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        } transition`}
        type="submit"
        disabled={loading}
      >
        {loading ? "در حال ثبت نام..." : "ثبت نام"}
      </button>
    </form>
  );
};

export default CompleteRegister;
