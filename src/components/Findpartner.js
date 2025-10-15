import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Findpartner.css";
import loginbg from "../assets/loginbg.jpg";

function Findpartner() {
  const navigate = useNavigate();

  return (
    <div
      className="findpartner-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="overlay"></div>
      <div className="findpartner-content">
        <h1 className="app-title">Find Your Match 💞</h1>
        <p className="tagline">Choose how you'd like to search</p>

        <div className="card-container">
          <div className="findpartner-card" onClick={() => navigate("/matchdemo")}>
            <h2>Find for Me</h2>
            <p>Discover matches tailored to your profile.</p>
          </div>

          <div className="findpartner-card" onClick={() => navigate("/Searchother")}>
            <h2>Find for Others</h2>
            <p>Help someone else find their perfect match.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Findpartner;
