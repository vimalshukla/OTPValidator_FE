import React, { useState, useEffect, useRef } from "react";
import { generateOtp, validateOtp } from "./services/otpService";
import GenerateOtp from "./components/GenerateOtp";
import OtpValidator from "./components/OtpValidator";

function App() {
  const [otpData, setOtpData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleOtpGenerated = ({ userId, otp }) => {
    setOtpData({ userId, otp });
    setResult(null);
  };

  const handleValidate = async (inputOtp) => {
    if (!otpData) return;
    setLoading(true);
    try {
      const data = await validateOtp(inputOtp, otpData.userId);
      setResult({ success: data.valid, message: data.message });
    } catch {
      setResult({ success: false, message: "Validation failed" });
    }
    setLoading(false);
  };

  return (
    <div>
      <h2>OTP Generator & Validator</h2>
      <GenerateOtp onOtpGenerated={handleOtpGenerated} />
      {otpData && (
        <div>
          <h3>Validate OTP</h3>
          <OtpValidator onValidate={handleValidate} loading={loading} result={result} />
        </div>
      )}
    </div>
  );
}

export default App;
