// src/components/Navbar.jsx
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="navbar">
      {/* LEFT TITLE */}
      <h1 className="navbar-title">
        <span className="black">Smart</span>{" "}
        <span className="orange">Water Meter</span>
      </h1>

      {/* RIGHT USER INFO */}
      <div className="navbar-user">
        <div className="name">chandan kr .M S/O vishvanath mukhiya</div>
        <div className="role">
          High Consumer Category – <span className="status-active">Active</span>
        </div>
      </div>
    </div>
  );
}
