import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreatePost.css";

export default function CreatePost() {
  const [form, setForm] = useState({ title: "", content: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
// CreatePost.jsx
const handleSubmit = async (e) => {
  e.preventDefault();
  const token = localStorage.getItem("token"); // Make sure token exists
  if (!token) {
    alert("Please login first!");
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/posts", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`, // Important!
      },
      body: JSON.stringify({ title: form.title, content: form.content }),
    });

    const data = await res.json();
    if (!res.ok) {
      alert(data.message || "Failed to create post");
    } else {
      console.log("Post created:", data);
      // redirect to posts page or clear form
    }
  } catch (err) {
    console.error(err);
    alert("Server error");
  }
};


  return (
    <div className="create-post-container">
      <form className="create-post-form" onSubmit={handleSubmit}>
        <h2>Create a Post</h2>
        {error && <div className="error">{error}</div>}
        {success && <div className="success">{success}</div>}
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          required
        />
        <textarea
          name="content"
          placeholder="Content"
          value={form.content}
          onChange={handleChange}
          required
        />
        <button type="submit">Post</button>
      </form>
    </div>
  );
}
