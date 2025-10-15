import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Searchother.css";
import loginbg from "../assets/loginbg.jpg";

function Searchother() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rashi: "",
    nakshatra: "",
    gender: ""
  });

  const rashiList = [
    "Mesha", "Vrishabha", "Mithuna", "Karka", "Simha", "Kanya",
    "Tula", "Vrishchika", "Dhanu", "Makara", "Kumbha", "Meena"
  ];

  const nakshatraList = [
    "Aswini", "Bharani", "Krittika", "Rohini", "Mirigasirisam", "Thiruvathirai",
    "Punarpusam", "Poosam", "Ayilyam", "Magam", "Pooram", "Utthiram",
    "Astham", "Chittirai", "Swati", "Visakam", "Anusham", "Ketai",
    "Mulam", "Pooradam", "Utthiradam", "Thiruvonam", "Avittam", "Sathayam",
    "Pooratadhi", "Utthiratadhi", "Revati"
  ];

  const rashiMap = {
    Mesha: 1,
    Vrishabha: 2,
    Mithuna: 3,
    Karka: 4,
    Simha: 5,
    Kanya: 6,
    Tula: 7,
    Vrishchika: 8,
    Dhanu: 9,
    Makara: 10,
    Kumbha: 11,
    Meena: 12
  };

  const nakshatraMap = {
    Aswini: 1,
    Bharani: 2,
    Krittika: 3,
    Rohini: 4,
    Mirigasirisam: 5,
    Thiruvathirai: 6,
    Punarpusam: 7,
    Poosam: 8,
    Ayilyam: 9,
    Magam: 10,
    Pooram: 11,
    Utthiram: 12,
    Astham: 13,
    Chittirai: 14,
    Swati: 15,
    Visakam: 16,
    Anusham: 17,
    Ketai: 18,
    Mulam: 19,
    Pooradam: 20,
    Utthiradam: 21,
    Thiruvonam: 22,
    Avittam: 23,
    Sathayam: 24,
    Pooratadhi: 25,
    Utthiratadhi: 26,
    Revati: 27
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = () => {
    const rashi_id = rashiMap[formData.rashi];
    const nakshatra_id = nakshatraMap[formData.nakshatra];
    const gender = formData.gender === "true";

    if (rashi_id && nakshatra_id && formData.gender !== "") {
      const payload = {
        rashi_id,
        nakshatra_id,
        gender
      };
      console.log("Submitted search parameters:", payload); // ✅ LOGGING HERE
      navigate("/matchotherdemo", { state: payload });
    } else {
      alert("Please fill all fields before proceeding.");
    }
  };

  return (
    <div
      className="searchother-container"
      style={{ backgroundImage: `url(${loginbg})` }}
    >
      <div className="overlay"></div>
      <div className="searchother-content">
        <h2>Search for Others 🔍</h2>

        <div className="form-group">
          <label>Rashi</label>
          <select name="rashi" value={formData.rashi} onChange={handleChange}>
            <option value="">Select Rashi</option>
            {rashiList.map((rashi) => (
              <option key={rashi} value={rashi}>{rashi}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Nakshatra</label>
          <select name="nakshatra" value={formData.nakshatra} onChange={handleChange}>
            <option value="">Select Nakshatra</option>
            {nakshatraList.map((nakshatra) => (
              <option key={nakshatra} value={nakshatra}>{nakshatra}</option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="true">Female</option>
            <option value="false">Male</option>
          </select>
        </div>

        <button className="submit-btn" onClick={handleSubmit}>
          Find Matches
        </button>
      </div>
    </div>
  );
}

export default Searchother;
