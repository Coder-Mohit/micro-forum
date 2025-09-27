import { useState, useEffect } from "react";
import "./Posts.css";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token"); // JWT token

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await fetch("http://localhost:3000/posts", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpvote = async (postId) => {
    try {
      await fetch(`http://localhost:3000/upvotes/${postId}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchPosts(); // Refresh posts after upvote
    } catch (err) {
      console.error("Error upvoting:", err);
    }
  };

  return (
    <div className="posts-container">
      <h1>All Posts</h1>
      {loading ? (
        <p>Loading posts...</p>
      ) : (
        <div className="posts-grid">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <h2>{post.title}</h2>
              <p>{post.content}</p>
              <div className="post-actions">
                <button onClick={() => handleUpvote(post.id)}>
                  👍 Upvote ({post.upvotesCount || 0})
                </button>
                <span>Comments: {post.commentsCount || 0}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
