import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Landing.css";
import loginbg from "../assets/loginbg.jpg";

function Landing() {
  const navigate = useNavigate();

  return (
    <div
      className="landing-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="overlay"></div>
      <div className="landing-content">
        <h1 className="app-title">Welcome to Ethernal Knots 💞</h1>
        <p className="tagline">Your journey to find the perfect match begins here</p>

        <div className="card-container">
          <div className="landing-card" onClick={() => navigate("/profile")}>
            <h2>Add Profile Details</h2>
            <p>Complete your profile to get better matches.</p>
          </div>

          <div className="landing-card" onClick={() => navigate("/findpartner")}>
            <h2>Find Partner</h2>
            <p>Browse and connect with potential matches.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Landing;
