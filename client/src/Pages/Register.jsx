import { useState } from "react";
import CheackOtp from "../feature/authentication/CheackOtp.jsx";
import ComplateRegister from "../feature/authentication/CompleteRegister.jsx";
import SendOtp from "../feature/authentication/SendOtp.jsx";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [signupToken, setSignupToken] = useState("");

  return (
    <main className="flex items-center justify-center min-h-screen bg-gray-100 p-4" dir="rtl">
      <section className="bg-white shadow-lg rounded-lg w-full max-w-md p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-center text-gray-800" id="regTitle">
          ایجاد حساب
        </h1>

        {/* Step 1: Phone */}
        {step === 1 && (
          <SendOtp
            step={step}
            setStep={setStep}
            phone={phone}
            setPhone={setPhone}
          />
        )}

        {/* Step 2: Check OTP */}
        {step === 2 && (
          <CheackOtp
            otp={otp}
            setOtp={setOtp}
            phone={phone}
            setStep={setStep}
            setSignupToken={setSignupToken}
          />
        )}

        {/* Step 3: Complete Registration */}
        {step === 3 && <ComplateRegister signupToken={signupToken} />}

        <div className="text-center mt-4 text-sm text-gray-500">
          <Link to="/login" className="text-blue-600 hover:underline">
            قبلاً ثبت نام کردی؟
          </Link>
        </div>
      </section>
    </main>
  );
}
