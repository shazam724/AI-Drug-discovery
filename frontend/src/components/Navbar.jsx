import React from "react";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        🧬 NeoDrug AI
      </div>

      <div className="nav-links">
        <a href="/">Dashboard</a>
        <a href="/">Analysis</a>
        <a href="/">About</a>
      </div>

    </nav>
  );
}

export default Navbar;