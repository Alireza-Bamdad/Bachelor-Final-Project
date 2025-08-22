import RecoveryPasswordContent from "../feature/authentication/RecoveryPasswordContent";

const RecoveryPassword = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          بازیابی رمز عبور
        </h2>
        <RecoveryPasswordContent />
      </div>
    </div>
  );
};

export default RecoveryPassword;
