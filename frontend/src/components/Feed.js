import React, { useState, useEffect } from "react";
import axios from "axios";
import Post from "./Post";
import CreatePost from "./CreatePost";

const Feed = ({ user }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const response = await axios.get("/api/posts/feed");
      setPosts(response.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching posts:", error);
      setLoading(false);
    }
  };

  const handleNewPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  const handleDeletePost = (postId) => {
    setPosts(posts.filter((post) => post._id !== postId));
  };

  const handleLikePost = async (postId) => {
    try {
      const response = await axios.post(`/api/posts/${postId}/like`);
      setPosts(
        posts.map((post) =>
          post._id === postId ? { ...post, likes: response.data.likes } : post
        )
      );
    } catch (error) {
      console.error("Error liking post:", error);
    }
  };

  const handleCommentPost = async (postId, text) => {
    try {
      const response = await axios.post(`/api/posts/${postId}/comment`, {
        text,
      });
      setPosts(
        posts.map((post) =>
          post._id === postId
            ? { ...post, comments: response.data.comments }
            : post
        )
      );
    } catch (error) {
      console.error("Error commenting on post:", error);
    }
  };

  if (loading) return <div className="container">Loading...</div>;

  return (
    <div className="container">
      <CreatePost onNewPost={handleNewPost} />
      {posts.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "50px", color: "#666" }}>
          <p>No posts yet. Follow some users or create your first post!</p>
        </div>
      ) : (
        posts.map((post) => (
          <Post
            key={post._id}
            post={post}
            currentUser={user}
            onDelete={handleDeletePost}
            onLike={handleLikePost}
            onComment={handleCommentPost}
          />
        ))
      )}
    </div>
  );
};

export default Feed;
