import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Matchother.css";
import loginbg from "../assets/loginbg.jpg";

export default function Matchother() {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => {
        setMatches(data);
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
      className="matchother-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="overlay"></div>

      <div className="top-bar">
        <button className="home-btn" onClick={() => navigate("/")}>🏠 Home</button>
      </div>

      <h2>Profiles for your Match 💫</h2>

      {/* Centered Match Cards */}
      <div className="centered-cards">
        <div className="card-scroll">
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
