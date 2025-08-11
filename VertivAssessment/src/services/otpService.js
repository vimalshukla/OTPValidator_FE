// Service for OTP API calls
const API_BASE_URL = "https://localhost:7004/api/Otp";

export async function generateOtp(userId, requestTime) {
  const response = await fetch(`${API_BASE_URL}/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({ userId, requestTime })
  });
  if (!response.ok) throw new Error("Failed to generate OTP");
  return response.json();
}

export async function validateOtp(otp, userId = "testuser") {
  const response = await fetch(`${API_BASE_URL}/validate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json"
    },
    body: JSON.stringify({ userId, otp })
  });
  if (!response.ok) throw new Error("Failed to validate OTP");
  return response.json();
}
