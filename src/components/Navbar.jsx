import { useState } from "react";
import "./Navbar.css";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav" style={{
      borderTopLeftRadius:"10px",
      borderTopRightRadius:"10px",
    }}>
      <div className="logo">Define Price </div>

      <ul className={`nav-links ${open ? "open" : ""}`}>
        <li>Home</li>
        <li>About</li>
        <li>Offerings</li>
        <li>Listings</li>
        <li>Blog</li>
        <li>Privacy Policy</li>
        <li>Terms & Conditions</li>
      </ul>

      <div className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </div>
    </nav>
  );
}
