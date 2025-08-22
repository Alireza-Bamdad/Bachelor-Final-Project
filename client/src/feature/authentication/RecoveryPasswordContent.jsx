import { useState } from "react";
import ForgetPassword from "./ForgetPassword";
import UpdatePassword from "./UpadtePassword";
import VerifyOtp from "./VerifyOtp";

const RecoveryPasswordContent = () => {
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [token, setToken] = useState("");

  const handleBack = (e) => {
    e.preventDefault();
    setStep((prev) => prev - 1);
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return <ForgetPassword phone={phone} setPhone={setPhone} setStep={setStep} />;
      case 2:
        return (
          <VerifyOtp
            otp={otp}
            setOtp={setOtp}
            phone={phone}
            setStep={setStep}
            handleBack={handleBack}
            setToken={setToken}
          />
        );
      case 3:
        return <UpdatePassword token={token} />;
      default:
        return null;
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6 mx-auto">
      {/* عنوان مرحله */}
      <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
        {step === 1 && "فراموشی رمز عبور"}
        {step === 2 && "تایید OTP"}
        {step === 3 && "بروزرسانی رمز عبور"}
      </h3>

      <div className="space-y-4">
        {renderStep()}
      </div>

      {/* دکمه بازگشت */}
      {step > 1 && (
        <button
          onClick={handleBack}
          className="mt-4 text-sm text-gray-500 hover:text-gray-700"
        >
          بازگشت
        </button>
      )}
    </div>
  );
};

export default RecoveryPasswordContent;
