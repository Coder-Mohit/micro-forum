import React from "react";
import { Link } from "react-router-dom"; // import Link from react-router-dom
import "./Navbar.css";

export default function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav className="navbar">
      <div className="logo">MindCrew</div>
      <div className="nav-links">
        {isLoggedIn ? (
          <>
            <Link to="/posts">
              <button className="nav-btn">Posts</button>
            </Link>
            <button className="nav-btn" onClick={onLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">
              <button className="nav-btn login">Login</button>
            </Link>
            <Link to="/register">
              <button className="nav-btn signup">Sign Up</button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
