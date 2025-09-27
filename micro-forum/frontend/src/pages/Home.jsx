import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  const goToCreatePost = () => {
    navigate("/create-post");
  };

  return (
    <div className="home-container">
      <Navbar isLoggedIn={true} />
      <main className="home-main">
        <div className="hero-section">
          <h1>Welcome to MindCrew!</h1>
          <p>Share your thoughts, explore ideas, and join the community.</p>
          <button className="create-post-btn" onClick={goToCreatePost}>
            + Create a Post
          </button>
        </div>
        <div className="features">
          <div className="feature-card">
            <h3>Upvote & Comment</h3>
            <p>Engage with posts and share your opinions.</p>
          </div>
          <div className="feature-card">
            <h3>Trending Topics</h3>
            <p>See what’s popular and join discussions.</p>
          </div>
          <div className="feature-card">
            <h3>Personal Feed</h3>
            <p>Posts recommended just for you.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
