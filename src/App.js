import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Common/Navbar";
import Footer from "./components/Common/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ParmaPro from "./pages/ParmaPro";
import NutrationHarm from "./pages/NutrationHarm";
import DoctorApp from "./pages/DoctorApp";
import OnlineCourse from "./pages/OnlineCourse";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/parma-pro" element={<ParmaPro />} />
            <Route path="/projects/nutration-harm" element={<NutrationHarm />} />
            <Route path="/projects/doctor-app" element={<DoctorApp />} />
            <Route path="/projects/online-course" element={<OnlineCourse />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
