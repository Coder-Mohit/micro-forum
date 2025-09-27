import { useNavigate } from "react-router-dom";
import "./Landing.css";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <header className="landing-header">
        <h1 className="logo">MicroForum</h1>
        <nav>
          <button onClick={() => navigate("/login")} className="nav-btn">
            Login
          </button>
          <button onClick={() => navigate("/register")} className="nav-btn signup">
            Sign Up
          </button>
        </nav>
      </header>

      <main className="landing-main">
        <div className="hero-text">
          <h2>Welcome to MicroForum</h2>
          <p>
            Share ideas, upvote content, and join discussions with the community.
          </p>
          <div className="cta-buttons">
            <button onClick={() => navigate("/register")} className="cta-btn">
              Get Started
            </button>
            <button onClick={() => navigate("/login")} className="cta-btn secondary">
              Login
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Forum Illustration"
          />
        </div>
      </main>

      <footer className="landing-footer">
        &copy; 2025 MicroForum. All rights reserved.
      </footer>
    </div>
  );
}
