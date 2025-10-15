import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { jsPDF } from "jspdf";
import "../styles/Matchdemo.css";
import loginbg from "../assets/loginbg.jpg";

export default function Matchdemo() {
  const [mainProfile, setMainProfile] = useState(null);
  const [matches, setMatches] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const filters = location.state?.filters || {};
    console.log("Filters received in Matchdemo:", filters);

    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => {
        const profile = data.find((user) => user.profile_id === 1);
        setMainProfile(profile);

        let others = data.filter(
          (user) => user.profile_id !== 1 && user.gender !== profile.gender
        );

        // Apply filters
        if (filters.minAge) others = others.filter(u => u.age >= filters.minAge);
        if (filters.maxAge) others = others.filter(u => u.age <= filters.maxAge);
        if (filters.minSalary) others = others.filter(u => u.salary_package >= filters.minSalary);
        if (filters.maxSalary) others = others.filter(u => u.salary_package <= filters.maxSalary);
        if (filters.minHeight) others = others.filter(u => u.height >= filters.minHeight);
        if (filters.maxHeight) others = others.filter(u => u.height <= filters.maxHeight);
        if (filters.gotra_id) others = others.filter(u => u.gotra_id === filters.gotra_id);
        if (filters.caste_id) others = others.filter(u => u.caste_id === filters.caste_id);
        if (filters.religion_id) others = others.filter(u => u.religion_id === filters.religion_id);
        if (filters.mangalik) others = others.filter(u => u.mangalik === true);
        if (filters.disability) others = others.filter(u => u.disability === true);

        const randomEight = others.sort(() => 0.5 - Math.random()).slice(0, 8);
        setMatches(randomEight);
      })
      .catch((error) => {
        console.error("Error fetching profiles:", error);
      });
  }, [location.state]);

  const handleDownloadProfilePDF = () => {
    if (!selectedProfile) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Matrimony Profile", 20, 20);
    doc.setFontSize(12);

    let y = 30;
    doc.setDrawColor(0);
    doc.setLineWidth(0.5);
    doc.rect(15, 25, 180, 250);

    Object.entries(selectedProfile).forEach(([key, value]) => {
      const label = key.replace(/_/g, " ").replace(/^\w/, c => c.toUpperCase());
      doc.setFont(undefined, "bold");
      doc.text(`${label}:`, 20, y);
      doc.setFont(undefined, "normal");
      doc.text(`${String(value)}`, 70, y);
      y += 10;
    });

    doc.save(`${selectedProfile.name}_Profile.pdf`);
  };

  const handleDownloadListPDF = () => {
    if (matches.length === 0) return;

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Suggested Matches", 20, 20);
    doc.setFontSize(12);

    let y = 30;
    doc.setFont(undefined, "bold");
    doc.text("Name", 20, y);
    doc.text("Age", 90, y);
    doc.text("Location", 130, y);
    doc.setFont(undefined, "normal");
    y += 10;

    matches.forEach((match) => {
      doc.text(match.name, 20, y);
      doc.text(String(match.age), 90, y);
      doc.text(match.job_location, 130, y);
      y += 10;
    });

    doc.save("Suggested_Matches_List.pdf");
  };

  return (
    <div
      className="match-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="overlay"></div>

      <div className="top-bar">
        <button className="home-btn" onClick={() => navigate("/")}>🏠 Home</button>
        <button className="home-btn" onClick={() => navigate("/filter")}>🔍 Filter</button>
      </div>

      <h2>Match Making Portal 💞</h2>
      <div className="match-grid">
        {/* Left Side: Main Profile */}
        <div className="profile-column fixed-left">
          <h3>Your Profile</h3>
          {mainProfile ? (
            <div className="profile-card">
              <p><strong>Name:</strong> {mainProfile.name}</p>
              <p><strong>Age:</strong> {mainProfile.age}</p>
              <p><strong>Location:</strong> {mainProfile.job_location}</p>
              <p><strong>Education:</strong> {mainProfile.education}</p>
              <p><strong>Occupation:</strong> {mainProfile.occupation}</p>
              <p><strong>Blood Group:</strong> {mainProfile.blood_group}</p>
              <p><strong>Salary:</strong> ₹{mainProfile.salary_package.toLocaleString()}</p>
              <p><strong>Gender:</strong> {mainProfile.gender}</p>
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
                <p><strong>Name:</strong> {match.name}</p>
                <p><strong>Age:</strong> {match.age}</p>
                <p><strong>Location:</strong> {match.job_location}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar with List Download */}
      <div className="bottom-bar">
        <button className="download-btn" onClick={handleDownloadListPDF}>
          📄 Download List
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

            <button className="download-btn" onClick={handleDownloadProfilePDF}>
              📄 Download PDF
            </button>

            <button className="close-btn" onClick={() => setSelectedProfile(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
