import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Profile.css";
import loginbg from "../assets/loginbg.jpg";

export default function Profile() {
  const navigate = useNavigate();
  const [activeCard, setActiveCard] = useState(null);

  const [personal, setPersonal] = useState({
    age: "",
    height: "",
    weight: "",
    salaryPackage: "",
    education: "",
    occupation: "",
    gender: "",
    maritalStatus: "",
    mangalik: "",
    disability: "",
    disabilityType: "",
    bloodGroup: "",
    religion: "",
    caste: "",
    rashiId: "",
    nakshatraId: "",
    gotraId: "",
  });

  const [address, setAddress] = useState({
    city: "",
    state: "",
    postalCode: "",
    country: "",
  });

  const [family, setFamily] = useState({
    fatherName: "",
    motherName: "",
    siblingsCount: "",
    annualIncome: "",
  });

  const religionOptions = [ /* your religion options here */ ];
  const casteOptions = [ /* your caste options here */ ];
  const rashiOptions = [ /* your rashi options here */ ];
  const nakshatraOptions = [ /* your nakshatra options here */ ];
  const gotraOptions = [ /* your gotra options here */ ];

  const handlePersonalChange = (e) => {
    const { name, value } = e.target;
    setPersonal((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setAddress((prev) => ({ ...prev, [name]: value }));
  };

  const handleFamilyChange = (e) => {
    const { name, value } = e.target;
    setFamily((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    const payload = {
      ...personal,
      ...address,
      ...family,
      mangalik: personal.mangalik === "Yes",
      disability: personal.disability === "Yes",
      disabilityType: personal.disability === "Yes" ? personal.disabilityType : null,
      rashiId: personal.rashiId ? Number(personal.rashiId) : null,
      nakshatraId: personal.nakshatraId ? Number(personal.nakshatraId) : null,
      gotraId: personal.gotraId ? Number(personal.gotraId) : null,
      siblingsCount: family.siblingsCount ? Number(family.siblingsCount) : null,
      annualIncome: family.annualIncome ? Number(family.annualIncome) : null,
      age: personal.age ? Number(personal.age) : null,
      height: personal.height ? Number(personal.height) : null,
      weight: personal.weight ? Number(personal.weight) : null,
      salaryPackage: personal.salaryPackage ? Number(personal.salaryPackage) : null,
    };

    try {
      setActiveCard(null);
      const res = await axios.post("http://localhost:9091/api/users/registerDetails", payload);
      if (res.status === 200 || res.status === 201) {
        alert("Profile submitted successfully");
        navigate("/");
      } else {
        alert("Something went wrong while submitting your profile.");
      }
    } catch (error) {
      console.error("Error submitting profile:", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <div className="profile-container" style={{ backgroundImage: `url(${loginbg})` }}>
      <div className="nav-buttons">
        <button onClick={() => navigate(-1)}>Back</button>
        <button onClick={() => navigate("/")}>Home</button>
      </div>

      <h2>Profile Details</h2>

      {/* Personal Info */}
      <div className="card">
        <h3 onClick={() => setActiveCard("personal")}>Personal Information</h3>
        {activeCard === "personal" && (
          <div className="card-body">
            {/* Personal inputs */}
            <input name="age" value={personal.age} onChange={handlePersonalChange} placeholder="Age" />
            <input name="height" value={personal.height} onChange={handlePersonalChange} placeholder="Height (cm)" />
            <input name="weight" value={personal.weight} onChange={handlePersonalChange} placeholder="Weight (kg)" />
            <input name="salaryPackage" value={personal.salaryPackage} onChange={handlePersonalChange} placeholder="Salary Package" />
            <input name="education" value={personal.education} onChange={handlePersonalChange} placeholder="Education" />
            <input name="occupation" value={personal.occupation} onChange={handlePersonalChange} placeholder="Occupation" />
            <select name="gender" value={personal.gender} onChange={handlePersonalChange}>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
            <select name="maritalStatus" value={personal.maritalStatus} onChange={handlePersonalChange}>
              <option value="">Marital Status</option>
              <option value="Single">Single</option>
              <option value="Married">Married</option>
              <option value="Divorced">Divorced</option>
            </select>
            <select name="mangalik" value={personal.mangalik} onChange={handlePersonalChange}>
              <option value="">Mangalik</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            <select name="disability" value={personal.disability} onChange={handlePersonalChange}>
              <option value="">Disability</option>
              <option value="Yes">Yes</option>
              <option value="No">No</option>
            </select>
            {personal.disability === "Yes" && (
              <input name="disabilityType" value={personal.disabilityType} onChange={handlePersonalChange} placeholder="Disability Type" />
            )}
            <input name="bloodGroup" value={personal.bloodGroup} onChange={handlePersonalChange} placeholder="Blood Group" />
            <select name="religion" value={personal.religion} onChange={handlePersonalChange}>
              <option value="">Select Religion</option>
              {religionOptions.map((opt) => (
                <option key={opt.id} value={opt.name}>{opt.name}</option>
              ))}
            </select>
            <select name="caste" value={personal.caste} onChange={handlePersonalChange}>
              <option value="">Select Caste</option>
              {casteOptions.map((opt) => (
                <option key={opt.id} value={opt.name}>{opt.name}</option>
              ))}
            </select>
            <select name="rashiId" value={personal.rashiId} onChange={handlePersonalChange}>
              <option value="">Select Rashi</option>
              {rashiOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
              ))}
            </select>
            <select name="nakshatraId" value={personal.nakshatraId} onChange={handlePersonalChange}>
              <option value="">Select Nakshatra</option>
              {nakshatraOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
              ))}
            </select>
            <select name="gotraId" value={personal.gotraId} onChange={handlePersonalChange}>
              <option value="">Select Gotra</option>
              {gotraOptions.map((opt) => (
                <option key={opt.id} value={opt.id}>{opt.name}</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Address Info */}
      <div className="card">
        <h3 onClick={() => setActiveCard("address")}>Address Information</h3>
        {activeCard === "address" && (
          <div className="card-body">
            <input name="city" value={address.city} onChange={handleAddressChange} placeholder="City" />
            <input name="state" value={address.state} onChange={handleAddressChange} placeholder="State" />
            <input name="postalCode" value={address.postalCode} onChange={handleAddressChange} placeholder="Postal Code" />
            <input name="country" value={address.country} onChange={handleAddressChange} placeholder="Country" />
          </div>
        )}
      </div>

      {/* Family Info */}
      <div className="card">
        <h3 onClick={() => setActiveCard("family")}>Family Information</h3>
        {activeCard === "family" && (
          <div className="card-body">
            <input name="fatherName" value={family.fatherName} onChange={handleFamilyChange} placeholder="Father's Name" />
            <input name="motherName" value={family.motherName} onChange={handleFamilyChange} placeholder="Mother's Name" />
            <input name="siblingsCount" value={family.siblingsCount} onChange={handleFamilyChange} placeholder="Number of Siblings" />
            <input name="annualIncome" value={family.annualIncome} onChange={handleFamilyChange} placeholder="Annual Income" />
          </div>
        )}
      </div>

      <button className="submit-btn" onClick={handleSubmit}>Submit Profile</button>
    </div>
  );
}
