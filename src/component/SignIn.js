import  { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import labVideo from "./assets/videos/lab_video.mp4";


export default function SignIn() {
  const [identifier, setIdentifier] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [isOtpSent, setIsOtpSent] = useState(false);
  const [userId, setUserId] = useState(null);
  const navigate = useNavigate();

  const handleOtpChange = (value, index) => {
    if (/^[0-9]?$/.test(value)) {
      const updatedOtp = [...otp];
      updatedOtp[index] = value;
      setOtp(updatedOtp);
      if (value && index < 5) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        if (nextInput) nextInput.focus();
      }
    }
  };

  // ✅ Send OTP API
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const input = identifier.trim();
    if (!input) return setError("Please enter your email or phone number.");

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^(\+91[\s-]?)?[6-9]\d{9}$/;

    const isEmail = emailPattern.test(input);
    const isPhone = phonePattern.test(input);

    if (!isEmail && !isPhone) {
      return setError("Enter a valid email or Indian phone number.");
    }

    setLoading(true);
    try {
      const endpoint = isEmail
        ? `${process.env.REACT_APP_API_URL}Auth/SignupOrLogin?email=${encodeURIComponent(input)}`
        : `${process.env.REACT_APP_API_URL}Auth/SignupOrLogin?phoneNumber=${encodeURIComponent(input)}`;

      const response = await fetch(endpoint, { method: "POST" });
      const data = await response.json();
      console.log("📡 Signup/Login API Response:", data);

      if (!response.ok) throw new Error("Failed to send OTP");

      if (data?.userId) setUserId(data.userId);

      setSuccess("✅ OTP sent successfully!");
      setIsOtpSent(true);
    } catch (err) {
      console.error("Send OTP Error:", err);
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

const handleVerifyOtp = async (e) => {
  e.preventDefault();
  setError("");
  setSuccess("");

  const enteredOtp = otp.join("");
  if (enteredOtp.length !== 6)
    return setError("Please enter the full 6-digit OTP.");

  setLoading(true);
  try {
    // 🔹 Verify OTP API (Phone-based)
    const endpoint = `${process.env.REACT_APP_API_URL}Auth/VerifyOtp?phoneNumber=${encodeURIComponent(
      identifier
    )}&otp=${enteredOtp}`;

    console.log("📡 Calling VerifyOtp:", endpoint);

    const response = await fetch(endpoint, { method: "POST" });

    let data = null;
    try {
      data = await response.json();
    } catch {
      console.warn("⚠️ Could not parse JSON response.");
      data = {};
    }

    console.log("🧾 API Response:", data);

    // ✅ Check success condition
    if (data?.succeeded && data?.data?.id) {
      const finalUserId = data.data.id;

      // ✅ Save user details dynamically in localStorage
      const userData = {
        identifier,
        userId: finalUserId,
        loginTime: new Date().toLocaleString(),
      };

      localStorage.setItem("medarphaUser", JSON.stringify(userData));

      setSuccess("✅ OTP verified successfully! Redirecting...");
      setTimeout(() => navigate("/profile"), 1500);
    } else {
      const msg =
        data?.messages?.[0] ||
        data?.message ||
        "❌ Invalid OTP. Please try again.";
      setError(msg);
    }
  } catch (err) {
    console.error("Verify OTP Error:", err);
    setError("❌ OTP verification failed. Try again.");
  } finally {
    setLoading(false);
  }
};


  return (
    <>
      <style>{`
        html, body { height: 100%; margin: 0; padding: 0; overflow-x: hidden; }
        .signin-container { min-height: 100vh; }
        .signin-left { position: relative; min-height: 100vh; overflow: hidden; }
        .signin-left video { position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover; }
        .signin-right { display: flex; justify-content: center; align-items: flex-start; background: #fff; min-height: 100vh; padding: 60px 40px; }
        .form-container { width: 100%; max-width: 400px; margin-top: 60px; }
        .otp-input { width: 40px; height: 40px; text-align: center; font-size: 1.2rem; border: 1px solid #ccc; border-radius: 6px; margin: 0 5px; }
        .submit-btn { padding: 8px 0; font-size: 0.9rem; border-radius: 6px; background-color: #66b2b2; border: none; color: #fff; }
        .submit-btn:hover { background-color: #5ca3a3; }
        @media (max-width: 992px) { .signin-left { min-height: 50vh; } }
      `}</style>

      <div className="container-fluid signin-container">
        <div className="row g-0">
          <div className="col-lg-6 signin-left">
            <video autoPlay loop muted playsInline src={labVideo} />
          </div>

          <div className="col-lg-6 signin-right">
            <div className="form-container text-center">
              <h3 className="mb-4 mt-5 text-danger fw-bold">
                Sign in to Medarpha
              </h3>

              {!isOtpSent ? (
                <form onSubmit={handleSendOtp}>
                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Email or Phone Number"
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    required
                  />
                  {error && <div className="text-danger small mb-2">{error}</div>}
                  {success && (
                    <div className="text-success small mb-2 fw-semibold">
                      {success}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="btn w-100 submit-btn mb-2"
                    disabled={loading}
                  >
                    {loading ? "Sending OTP..." : "Send OTP"}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp}>
                  <div className="d-flex justify-content-center mb-3">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-${index}`}
                        type="text"
                        maxLength="1"
                        className="otp-input"
                        value={digit}
                        onChange={(e) => handleOtpChange(e.target.value, index)}
                      />
                    ))}
                  </div>
                  {error && <div className="text-danger small mb-2">{error}</div>}
                  {success && (
                    <div className="text-success small mb-2 fw-semibold">
                      {success}
                    </div>
                  )}
                  <button
                    type="submit"
                    className="btn w-100 submit-btn mb-2"
                    disabled={loading}
                  >
                    {loading ? "Verifying..." : "Verify OTP"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
