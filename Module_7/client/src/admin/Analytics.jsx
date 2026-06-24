import React from "react";

function Analytics() {
  const totalUsers = 120;
  const totalSchemes = 25;
  const totalComplaints = 40;
  const resolvedComplaints = 32;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Analytics Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div style={cardStyle}>
          <h2>{totalUsers}</h2>
          <p>Total Users</p>
        </div>

        <div style={cardStyle}>
          <h2>{totalSchemes}</h2>
          <p>Total Schemes</p>
        </div>

        <div style={cardStyle}>
          <h2>{totalComplaints}</h2>
          <p>Total Complaints</p>
        </div>

        <div style={cardStyle}>
          <h2>{resolvedComplaints}</h2>
          <p>Resolved Complaints</p>
        </div>
      </div>
    </div>
  );
}

const cardStyle = {
  padding: "25px",
  borderRadius: "10px",
  boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
  textAlign: "center",
};

export default Analytics;