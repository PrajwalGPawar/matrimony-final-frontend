import React, { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import "../styles/Login.css";
import loginbg from "../assets/loginbg.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  // Pre-fill email/password if passed from Register
  useEffect(() => {
    if (location.state?.email && location.state?.password) {
      setEmail(location.state.email);
      setPassword(location.state.password);
    }
  }, [location.state]);

  const handleLoginClick = () => {
    if (email && password) {
      alert(`Welcome back, ${email}!`);
      navigate("/landing");   // ✅ Go to Landing page after login
    } else {
      alert("Please enter both email and password.");
    }
  };

  return (
    <div
      className="login-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      {/* Home Button */}
      <button className="home-button" onClick={() => navigate("/")}>
        🏠 Home
      </button>

      <div className="login-box">
        <h2>Matrimony Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="login-button" onClick={handleLoginClick}>
          Login
        </button>

        <p className="register-text">
          Don’t have an account?{" "}
          <Link to="/register" className="register-link">
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
