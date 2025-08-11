import React from "react";
import styles from "./OtpDisplay.module.css";

const OtpDisplay = ({ otp, secondsLeft }) => (
  <div className={styles.otpContainer}>
    <div className={styles.otpCode}>{otp}</div>
    <div className={styles.timer}>Expires in: {secondsLeft}s</div>
  </div>
);

export default OtpDisplay;
