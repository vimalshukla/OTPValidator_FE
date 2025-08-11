import React, { useState } from "react";
import { generateOtp as apiGenerateOtp } from "../services/otpService";

const GenerateOtp = ({ onOtpGenerated }) => {
  const [userId, setUserId] = useState("");
  const [otp, setOtp] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerId, setTimerId] = useState(null);
  const [requestTime, setRequestTime] = useState("");

  const handleGenerate = async () => {
    const now = new Date().toISOString();
    setRequestTime(now);
    try {
      const data = await apiGenerateOtp(userId, now);
      setOtp(data.otp);
      setSecondsLeft(data.expiresIn || 60);
      if (timerId) clearInterval(timerId);
      const id = setInterval(() => {
        setSecondsLeft(s => {
          if (s <= 1) {
            clearInterval(id);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
      setTimerId(id);
      if (onOtpGenerated) onOtpGenerated({ userId, otp: data.otp });
    } catch {
      setOtp("");
      setSecondsLeft(0);
    }
  };

  return (
    <>
      {!otp ? (
        <div>
          <label>User ID: </label>
          <input
            type="text"
            value={userId}
            onChange={e => setUserId(e.target.value)}
          />
          <button onClick={handleGenerate} disabled={!userId}>Generate OTP</button>
        </div>
      ) : (
        <div>
          <div>OTP: {otp}</div>
          <div>Expires in: {secondsLeft}s</div>
        </div>
      )}
    </>
  );
};

export default GenerateOtp;
