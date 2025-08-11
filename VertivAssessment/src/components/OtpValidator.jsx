import React, { useState } from "react";
import styles from "./OtpValidator.module.css";

const OtpValidator = ({ onValidate, loading, result }) => {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onValidate(input);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Enter OTP"
        className={styles.input}
        maxLength={6}
        required
      />
      <button type="submit" className={styles.button} disabled={loading}>
        Validate OTP
      </button>
      {result && (
        <div className={result.success ? styles.success : styles.error}>
          {result.message}
        </div>
      )}
    </form>
  );
};

export default OtpValidator;
