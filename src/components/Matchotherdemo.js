import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { jsPDF } from "jspdf";
import "../styles/Matchotherdemo.css";
import loginbg from "../assets/loginbg.jpg";

export default function Matchotherdemo() {
  const [matches, setMatches] = useState([]);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const filters = location.state?.filters || {};
    console.log("Filters received in Matchotherdemo:", filters);

    fetch("http://localhost:3001/users")
      .then((res) => res.json())
      .then((data) => {
        let filtered = [...data];

        if (filters.minAge) filtered = filtered.filter(u => u.age >= filters.minAge);
        if (filters.maxAge) filtered = filtered.filter(u => u.age <= filters.maxAge);
        if (filters.minSalary) filtered = filtered.filter(u => u.salary_package >= filters.minSalary);
        if (filters.maxSalary) filtered = filtered.filter(u => u.salary_package <= filters.maxSalary);
        if (filters.minHeight) filtered = filtered.filter(u => u.height >= filters.minHeight);
        if (filters.maxHeight) filtered = filtered.filter(u => u.height <= filters.maxHeight);
        if (filters.gotra_id) filtered = filtered.filter(u => u.gotra_id === filters.gotra_id);
        if (filters.caste_id) filtered = filtered.filter(u => u.caste_id === filters.caste_id);
        if (filters.religion_id) filtered = filtered.filter(u => u.religion_id === filters.religion_id);
        if (filters.mangalik) filtered = filtered.filter(u => u.mangalik === true);
        if (filters.disability) filtered = filtered.filter(u => u.disability === true);

        const randomEight = filtered.sort(() => 0.5 - Math.random()).slice(0, 8);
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
    doc.text("Filtered Matches", 20, 20);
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

    doc.save("Filtered_Matches_List.pdf");
  };

  return (
    <div className="matchotherdemo-container" style={{ backgroundImage: `url(${loginbg})` }}>
      <div className="overlay"></div>

      <div className="top-bar">
        <button className="home-btn" onClick={() => navigate("/")}>🏠 Home</button>
        <button className="home-btn" onClick={() => navigate("/filterother")}>🔍 Filter</button>
      </div>

      <h2>Explore Filtered Matches 🌟</h2>

      <div className="centered-cards">
        <div className="card-scroll">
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

      <div className="bottom-bar">
        <button className="download-btn" onClick={handleDownloadListPDF}>
          📄 Download List
        </button>
      </div>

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
