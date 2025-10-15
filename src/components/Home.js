import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
// import loginbg from "../assets/loginbg.jpg";
import homebg from "../assets/homebg2.jpg";

function Home() {
  const navigate = useNavigate();

  return (
    <div
      className="home-container"
      style={{ backgroundImage: `url(${homebg})` }}
    >
      <div className="overlay"></div>
      <div className="home-content">
        <h1 className="app-title">Ethernal Knots 💞</h1>
        <p className="tagline">Where Hearts Meet and Stories Begin</p>

        <div className="card-container">
          <div className="home-card" onClick={() => navigate("/login")}>
            <h2>Login</h2>
            <p>Already have an account? Sign in here.</p>
          </div>

          <div className="home-card" onClick={() => navigate("/register")}>
            <h2>Register</h2>
            <p>New to Ethernal Knots? Create your profile now.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
