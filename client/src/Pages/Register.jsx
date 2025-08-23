import { useState } from "react";
import CheackOtp from "../feature/authentication/CheackOtp.jsx";
import ComplateRegister from "../feature/authentication/CompleteRegister.jsx";
import SendOtp from "../feature/authentication/SendOtp.jsx";
import { Link } from "react-router-dom";

export default function RegisterPage() {
  const [step, setStep] = useState(3);
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [signupToken, setSignupToken] = useState("");

    const handleBack = (e) => {
    e.preventDefault();
    setStep((prev) => prev - 1);
  };

  return (
    <main className="flex items-center justify-center mt-5" dir="rtl">
      <section className=" shadow-lg rounded-lg p-6 space-y-6">
        <h1 className="text-2xl font-semibold text-center" id="regTitle">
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
            handleBack={handleBack}


          />
        )}

        {/* Step 3: Complete Registration */}
        {step === 3 && <ComplateRegister signupToken={signupToken}  handleBack={handleBack} />}

        <div className="text-center mt-4 text-sm text-gray-500">
          <Link to="/login" className="text-blue-600 hover:underline">
            قبلاً ثبت نام کردی؟
          </Link>
        </div>
      </section>
    </main>
  );
}
