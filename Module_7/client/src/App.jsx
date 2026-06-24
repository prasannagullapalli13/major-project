import React, { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import CountUp from "react-countup";

import Sidebar from "./components/Sidebar";
import Users from "./pages/Users";
import Schemes from "./pages/Schemes";
import Complaints from "./pages/Complaints";

export default function App() {
  const [userCount, setUserCount] = useState(0);
  const [schemeCount, setSchemeCount] = useState(0);
  const [complaintCount, setComplaintCount] = useState(0);

  useEffect(() => {
    loadCounts();
  }, []);

  const loadCounts = async () => {
    try {
      const users = await axios.get("http://localhost:5000/users");
      const schemes = await axios.get("http://localhost:5000/schemes");
      const complaints = await axios.get("http://localhost:5000/complaints");

      setUserCount(users.data.length);
      setSchemeCount(schemes.data.length);
      setComplaintCount(complaints.data.length);
    } catch (err) {
      console.log("Error loading counts:", err);
    }
  };

  return (
    <BrowserRouter>
      <div
        style={{
          display: "flex",
          minHeight: "100vh",
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url("https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Sidebar */}
        <Sidebar />

        {/* Main Area */}
        <div style={{ flex: 1, padding: "20px" }}>
          
          {/* HEADER */}
          <div
            style={{
              background: "linear-gradient(90deg,#ff9933,#ffffff,#138808)",
              padding: "15px",
              borderRadius: "12px",
              marginBottom: "20px",
              textAlign: "center",
              boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
            }}
          >
            <h1 style={{ color: "#000080", margin: 0 }}>
              Government Welfare Scheme Portal
            </h1>

            <p style={{ marginTop: "5px", fontWeight: "bold" }}>
              Admin Dashboard
            </p>

            <p style={{ margin: 0, color: "#444" }}>
              Manage Users, Schemes and Complaints Efficiently
            </p>
          </div>

          {/* DASHBOARD CARDS */}
          <div
            style={{
              display: "flex",
              gap: "20px",
              marginBottom: "20px",
              flexWrap: "wrap",
            }}
          >
            <div
              style={{
                background: "#4caf50",
                color: "white",
                padding: "20px",
                borderRadius: "15px",
                width: "220px",
                textAlign: "center",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <h3>Total Users</h3>
              <h2>
  <CountUp end={userCount} duration={1.5} />
</h2>
            </div>

            <div
              style={{
                background: "#2196f3",
                color: "white",
                padding: "20px",
                borderRadius: "15px",
                width: "220px",
                textAlign: "center",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <h3>Total Schemes</h3>
              <h2>
  <CountUp end={schemeCount} duration={1.5} />
</h2>
            </div>

            <div
              style={{
                background: "#ff9800",
                color: "white",
                padding: "20px",
                borderRadius: "15px",
                width: "220px",
                textAlign: "center",
                boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
              }}
            >
              <h3>Total Complaints</h3>
              <h2>
  <CountUp end={complaintCount} duration={1.5} />
</h2>
            </div>
          </div>

          {/* ROUTES */}
          <div
            style={{
              background: "rgba(255,255,255,0.95)",
              padding: "20px",
              borderRadius: "15px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
            }}
          >
            <Routes>
              <Route path="/" element={<Users refreshCounts={loadCounts} />} />
              <Route path="/users" element={<Users refreshCounts={loadCounts} />} />
              <Route path="/schemes" element={<Schemes refreshCounts={loadCounts} />} />
              <Route path="/complaints" element={<Complaints refreshCounts={loadCounts} />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}