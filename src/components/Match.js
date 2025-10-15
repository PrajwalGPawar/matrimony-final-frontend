import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Match.css";
import loginbg from "../assets/loginbg.jpg";

export default function Match() {
  const [mainProfile, setMainProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => {
        const profile = data.find((user) => user.profile_id === 1);
        setMainProfile(profile);

        const others = data.filter((user) => user.profile_id !== 1);
        const randomEight = others.sort(() => 0.5 - Math.random()).slice(0, 8);
        setMatches(randomEight);
      })
      .catch((error) => {
        console.error("Error fetching profiles:", error);
      });
  }, []);

  const handleDownloadPDF = () => {
    alert("PDF download feature coming soon!");
  };

  return (
    <div
      className="match-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="overlay"></div>

      <div className="top-bar">
        <button className="home-btn" onClick={() => navigate("/")}>🏠 Home</button>
      </div>

      <h2>Match Making Portal 💞</h2>
      <div className="match-grid">
        {/* Left Side: Main Profile */}
        <div className="profile-column fixed-left">
          <h3>Your Profile</h3>
          {mainProfile ? (
            <div className="profile-card">
              <p><strong>ID:</strong> {mainProfile.profile_id}</p>
              <p><strong>Age:</strong> {mainProfile.age}</p>
              <p><strong>Location:</strong> {mainProfile.job_location}</p>
              <p><strong>Education:</strong> {mainProfile.education}</p>
              <p><strong>Occupation:</strong> {mainProfile.occupation}</p>
              <p><strong>Blood Group:</strong> {mainProfile.blood_group}</p>
              <p><strong>Salary:</strong> ₹{mainProfile.salary_package.toLocaleString()}</p>
            </div>
          ) : (
            <p>Loading profile...</p>
          )}
        </div>

        {/* Right Side: Match Cards */}
        <div className="profile-column scroll-right">
          <h3>Suggested Matches</h3>
          <div className="card-list">
            {matches.map((match) => (
              <div
                key={match.profile_id}
                className="match-card"
                onClick={() => setSelectedProfile(match)}
              >
                <p><strong>ID:</strong> {match.profile_id}</p>
                <p><strong>Age:</strong> {match.age}</p>
                <p><strong>Location:</strong> {match.job_location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bottom-bar">
        <button className="download-btn" onClick={handleDownloadPDF}>
          📄 Download PDF
        </button>
      </div>

      {/* Popup Modal */}
      {selectedProfile && (
        <div className="modal-overlay" onClick={() => setSelectedProfile(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Full Profile Details</h3>
            <div className="profile-details">
              {Object.entries(selectedProfile).map(([key, value]) => (
                <p key={key}>
                  <strong>{key.replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase())}:</strong> {String(value)}
                </p>
              ))}
            </div>
            <button className="close-btn" onClick={() => setSelectedProfile(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
