import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Common/Navbar";
import Footer from "./components/Common/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import DevGenie from "./pages/DevGenie";
import LingualLearn from "./pages/LingualLearn";
import OnlineCompiler from "./pages/OnlineCompiler";
import FreshmanExam from "./pages/FreshmanExam";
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
            <Route path="/projects/dev-genie" element={<DevGenie />} />
            <Route path="/projects/lingual-learn" element={<LingualLearn />} />
            <Route path="/projects/online-compiler" element={<OnlineCompiler />} />
            <Route path="/projects/freshman-exam" element={<FreshmanExam />} />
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
