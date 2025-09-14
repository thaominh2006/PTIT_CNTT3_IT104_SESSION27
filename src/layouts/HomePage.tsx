import React from "react";
import { NavLink, Outlet } from "react-router-dom";

export default function HomePage() {
  return (
    <div>
      <nav
        style={{
          display: "flex",
          background: "#007bff",
          padding: "10px",
          textAlign: "center",
          flexDirection: "row",
          justifyContent: "space-between",
        }}
      >
        <NavLink to="/" style={{ color: "#fff", margin: "0 15px" }}>
          Home
        </NavLink>
        <NavLink to="/about" style={{ color: "#fff", margin: "0 15px" }}>
          About
        </NavLink>
        <NavLink to="/contact" style={{ color: "#fff", margin: "0 15px" }}>
          Contact
        </NavLink>
      </nav>
      <main style={{ padding: "20px", textAlign: "center" }}>
        <Outlet />
      </main>
    </div>
  );
}
