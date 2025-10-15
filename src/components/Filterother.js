import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Filter.css";
import loginbg from "../assets/loginbg.jpg";

const casteMap = {
  Brahmin: 1, Kshatriya: 2, Vaishya: 3, Shudra: 4, Dalit: 5,
  Adivasi: 6, Kayastha: 7, Rajput: 8, Yadav: 9, Kurmi: 10,
  Jat: 11, Gupta: 12, Nair: 13, Maratha: 14, Koli: 15,
  Baniya: 16, Lingayat: 17, Vokkaliga: 18, Reddy: 19,
  Kamma: 20, Sunni: 21, Shai: 22
};

const gotraMap = {
  Atri: 1, Bharadwaj: 2, Gautam: 3, Jamadagni: 4,
  Kashyap: 5, Vashishtha: 6, Vishwamitra: 7
};

const religionMap = {
  Christianity: 1, Judaism: 2, Islam: 3, Buddhism: 4,
  Zoroastrian: 5, Hindu: 6, Sikh: 7, Shinto: 8,
  Bahai: 9, Taoism: 10, Jain: 11, Confucianism: 12,
  Syncretic: 13, Religions: 14, Animist: 15,
  NonReligious: 16, Others: 17
};

const Filterother = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    minAge: "", maxAge: "",
    minSalary: "", maxSalary: "",
    minHeight: "", maxHeight: "",
    gotra: "", caste: "", religion: "",
    mangalik: false, disability: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilters({
      ...filters,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {};
    if (filters.minAge) payload.minAge = Number(filters.minAge);
    if (filters.maxAge) payload.maxAge = Number(filters.maxAge);
    if (filters.minSalary) payload.minSalary = Number(filters.minSalary);
    if (filters.maxSalary) payload.maxSalary = Number(filters.maxSalary);
    if (filters.minHeight) payload.minHeight = Number(filters.minHeight);
    if (filters.maxHeight) payload.maxHeight = Number(filters.maxHeight);
    if (filters.gotra) payload.gotra_id = gotraMap[filters.gotra];
    if (filters.caste) payload.caste_id = casteMap[filters.caste];
    if (filters.religion) payload.religion_id = religionMap[filters.religion];
    if (filters.mangalik) payload.mangalik = true;
    if (filters.disability) payload.disability = true;

    console.log("Applied Filters (other):", payload);
    navigate("/matchotherdemo", { state: { filters: payload } });
  };

  return (
    <div className="filter-container" style={{ backgroundImage: `url(${loginbg})` }}>
      <div className="filter-box">
        <h2 className="filter-title">Explore More Matches 🌟</h2>
        <form className="filter-form" onSubmit={handleSubmit}>
          <div className="filter-row">
            <input type="number" name="minAge" placeholder="Minimum Age" value={filters.minAge} onChange={handleChange} />
            <input type="number" name="maxAge" placeholder="Maximum Age" value={filters.maxAge} onChange={handleChange} />
          </div>

          <div className="filter-row">
            <input type="number" name="minSalary" placeholder="Minimum Salary" value={filters.minSalary} onChange={handleChange} />
            <input type="number" name="maxSalary" placeholder="Maximum Salary" value={filters.maxSalary} onChange={handleChange} />
          </div>

          <div className="filter-row">
            <input type="number" name="minHeight" placeholder="Minimum Height (cm)" value={filters.minHeight} onChange={handleChange} />
            <input type="number" name="maxHeight" placeholder="Maximum Height (cm)" value={filters.maxHeight} onChange={handleChange} />
          </div>

          <div className="filter-row">
            <select name="gotra" value={filters.gotra} onChange={handleChange}>
              <option value="">Select Gotra</option>
              {Object.keys(gotraMap).map((g) => <option key={g} value={g}>{g}</option>)}
            </select>
            <select name="caste" value={filters.caste} onChange={handleChange}>
              <option value="">Select Caste</option>
              {Object.keys(casteMap).map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div className="filter-row">
            <select name="religion" value={filters.religion} onChange={handleChange}>
              <option value="">Select Religion</option>
              {Object.keys(religionMap).map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>

          <div className="filter-checkbox">
            <label>
              <input type="checkbox" name="mangalik" checked={filters.mangalik} onChange={handleChange} />
              Mangalik
            </label>
            <label>
              <input type="checkbox" name="disability" checked={filters.disability} onChange={handleChange} />
              Disability
            </label>
          </div>

          <button type="submit" className="filter-btn">Apply Filters</button>
        </form>
      </div>
    </div>
  );
};

export default Filterother;
