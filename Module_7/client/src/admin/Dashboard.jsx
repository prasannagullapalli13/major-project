import React from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div style={{ display: "flex" }}>
        <Sidebar />

        <div style={{ padding: "20px", flex: 1 }}>
          <h1>Admin Dashboard</h1>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "20px",
            }}
          >
            <div style={card}>👥 Users</div>
            <div style={card}>📋 Schemes</div>
            <div style={card}>⚠ Complaints</div>
            <div style={card}>📊 Analytics</div>
            <div style={card}>📑 Reports</div>
          </div>
        </div>
      </div>
    </>
  );
}

const card = {
  padding: "30px",
  background: "#f1f5f9",
  borderRadius: "10px",
  textAlign: "center",
  fontWeight: "bold",
};

export default Dashboard;