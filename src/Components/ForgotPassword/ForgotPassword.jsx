import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./ForgotPassword.css";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }
    setMessage(
      "If an account exists with this email, reset instructions have been sent.",
    );
  };

  return (
    <main className="auth-page">
      <section className="auth-panel">
        <div className="auth-copy">
          <span>Password help</span>
          <h1>Reset your password</h1>
          <p>
            Enter your account email and we&apos;ll send reset instructions.
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {message && <div className="auth-success">{message}</div>}

          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <button type="submit" className="btn btn-primary auth-button">
            Send reset link
          </button>
        </form>

        <p className="auth-footer">
          Remembered your password? <Link to="/login">Login</Link>
        </p>
      </section>
    </main>
  );
};

export default ForgotPassword;
