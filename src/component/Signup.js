import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from "react-router-dom";
import logo from "./assets/images/medrpha_logo.png";

export default function RegistrationCard() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!agree) {
      setError("You must agree to the Privacy Policy");
      return;
    }
    setError("");
    alert(`Account created for ${firstName} ${lastName} (${email})`);
  };

  return (
    <>
      <style>{`
        html, body, #root {
          height: 100%;
          margin: 0;
          padding: 0;
          overflow: hidden;
        }

        .signup-wrapper {
          height: 100%;
          width: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .signup-card {
          background: #fff;
          padding: 28px;
          border-radius: 10px;
          width: 100%;
          max-width: 450px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        }

        .submit-btn {
          padding: 7px 0;
          font-size: 0.9rem;
          border-radius: 6px;
          background-color: #66b2b2;
          border: none;
          color: #fff;
        }

        .submit-btn:hover {
          background-color: #66b2b2;
        }

        .logo-img {
          width: 120px;
          display: block;
          margin: 0 auto 15px auto;
        }

        /* Custom floating input */
        .input-group {
          position: relative;
          margin-bottom: 1rem;
        }

        .custom-input {
          width: 100%;
          padding: 10px 12px;
          font-size: 0.875rem;
          border: 1px solid #ccc;
          border-radius: 5px;
          background: transparent;
          outline: none;
        }

        .custom-label {
          position: absolute;
          left: 12px;
          top: 10px;
          font-size: 0.75rem;
          color: #66b2b2;
          background: #fff;
          padding: 0 4px;
          pointer-events: none;
          transition: all 0.2s ease;
        }

        .custom-input:focus + .custom-label,
        .custom-input:not(:placeholder-shown) + .custom-label {
          top: -8px;
          left: 10px;
          font-size: 0.65rem;
          color: #66b2b2;
        }

        .form-check-label a {
          color: #66b2b2;
          text-decoration: none;
        }

        .form-check-label a:hover {
          text-decoration: underline;
        }
      `}</style>

      <div className="signup-wrapper mt-5">
        <div className="signup-card">
          <img src={logo} alt="Company Logo" className="logo-img" />
          <h6 className="text-center mb-3">Create Account</h6>

          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-6">
                <div className="input-group">
                  <input
                    type="text"
                    className="custom-input"
                    placeholder=" "
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                  <label className="custom-label">First Name</label>
                </div>
              </div>
              <div className="col-6">
                <div className="input-group">
                  <input
                    type="text"
                    className="custom-input"
                    placeholder=" "
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                  <label className="custom-label">Last Name</label>
                </div>
              </div>
            </div>

            <div className="input-group">
              <input
                type="email"
                className="custom-input"
                placeholder=" "
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <label className="custom-label">Email Address</label>
            </div>

            <div className="input-group">
              <input
                type="password"
                className="custom-input"
                placeholder=" "
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <label className="custom-label">Password</label>
            </div>

            {error && <div className="text-danger mb-2">{error}</div>}

            <div className="form-check mb-3">
              <input
                type="checkbox"
                className="form-check-input"
                id="agreePolicy"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
              />
              <label className="form-check-label" htmlFor="agreePolicy">
                I agree to the <a href="/privacy-policy">Privacy Policy</a>
              </label>
            </div>

            <button type="submit" className="submit-btn w-100">
              Create Account
            </button>

            <p className="text-center mt-3 mb-0">
              Already have an account? <Link to="/SignIn">Sign in</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
