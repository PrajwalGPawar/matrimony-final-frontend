import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Profile from "./components/Profile";
import Login from "./components/Login";
import Home from "./components/Home";
import Register from "./components/Register";   // ✅ add this
import Filter from "./components/Filter";       // ✅ add this
import Landing from "./components/Landing"
import Findpartner from "./components/Findpartner";
import Match from "./components/Match";
import Searchother from "./components/Searchother";
import Matchother from "./components/Matchother";
import Matchdemo from "./components/Matchdemo";
import Filterother from "./components/Filterother";
import Matchotherdemo from "./components/Matchotherdemo";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />
        <Route path="/filter" element={<Filter />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} /> {/* lowercase path is better */}
        <Route path="/Landing" element={<Landing />} />
        <Route path="/findpartner" element={<Findpartner />} />
        <Route path="/match" element={<Match/>}/>
        <Route path="/searchother" element={<Searchother/>}/>
        <Route path="/matchother" element={<Matchother/>}/>
        <Route path="/matchdemo" element={<Matchdemo/>}/>
        <Route path="/filterother" element={<Filterother/>}/>
        <Route path="/matchotherdemo" element={<Matchotherdemo/>}/>
      </Routes>
    </Router>
  );
}

export default App;
