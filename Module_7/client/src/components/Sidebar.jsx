import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaUsers, FaListAlt, FaExclamationCircle } from "react-icons/fa";

export default function Sidebar() {
  const location = useLocation();

  const menu = [
    { name: "Users", path: "/users", icon: <FaUsers /> },
    { name: "Schemes", path: "/schemes", icon: <FaListAlt /> },
    { name: "Complaints", path: "/complaints", icon: <FaExclamationCircle /> },
  ];

  return (
    <div style={sidebarStyle}>
      <h2 style={titleStyle}>Admin Panel</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {menu.map((item) => {
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={item.path}
              to={item.path}
              style={{
                ...linkStyle,
                background: isActive
                  ? "rgba(168, 225, 213, 0.25)"
                  : "rgba(255,255,255,0.08)",
                borderLeft: isActive ? "4px solid #ffeb3b" : "4px solid transparent",
                transform: isActive ? "scale(1.03)" : "scale(1)",
              }}
            >
              <span style={{ fontSize: "18px" }}>{item.icon}</span>
              {item.name}
            </Link>
          );
        })}
      </div>
    </div>
  );
}

/* 🌟 Glass Sidebar Style */
const sidebarStyle = {
  width: "250px",
  minHeight: "100vh",
  padding: "20px",
  color: "white",

  /* Glass effect */
  background: "rgba(13, 71, 161, 0.75)",
  backdropFilter: "blur(12px)",

  boxShadow: "2px 0 20px rgba(0,0,0,0.3)",
};

/* Title */
const titleStyle = {
  textAlign: "center",
  marginBottom: "30px",
  fontSize: "22px",
  letterSpacing: "1px",
};

/* Links */
const linkStyle = {
  display: "flex",
  alignItems: "center",
  gap: "10px",

  padding: "12px 15px",
  borderRadius: "10px",

  textDecoration: "none",
  color: "white",
  fontWeight: "bold",
  fontSize: "16px",

  transition: "0.3s",
};