import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Post from "./Post";

const Profile = ({ user: currentUser }) => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, [id]);

  const fetchProfile = async () => {
    try {
      const response = await axios.get(`/api/users/${id}`);
      setProfile(response.data.user);
      setPosts(response.data.posts);
      setIsFollowing(currentUser.following?.includes(id) || false);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching profile:", error);
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      await axios.post(`/api/users/${id}/follow`);
      setIsFollowing(!isFollowing);
      // Update follower count
      setProfile((prev) => ({
        ...prev,
        followers: isFollowing
          ? prev.followers.filter((f) => f !== currentUser.id)
          : [...prev.followers, currentUser.id],
      }));
    } catch (error) {
      console.error("Error following user:", error);
    }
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
  if (!profile) return <div className="container">User not found</div>;

  const isOwnProfile = profile._id === currentUser.id;

  return (
    <div className="container">
      <div className="profile-header">
        <h2>{profile.username}</h2>
        <div className="profile-stats">
          <div className="stat">
            <span className="stat-number">{posts.length}</span>
            <span>Posts</span>
          </div>
          <div className="stat">
            <span className="stat-number">{profile.followers.length}</span>
            <span>Followers</span>
          </div>
          <div className="stat">
            <span className="stat-number">{profile.following.length}</span>
            <span>Following</span>
          </div>
        </div>
        {!isOwnProfile && (
          <button
            onClick={handleFollow}
            className={`btn ${isFollowing ? "btn-secondary" : "btn-primary"}`}
          >
            {isFollowing ? "Unfollow" : "Follow"}
          </button>
        )}
      </div>

      {posts.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "50px", color: "#666" }}>
          <p>
            {isOwnProfile
              ? "You haven't posted anything yet."
              : `${profile.username} hasn't posted anything yet.`}
          </p>
        </div>
      ) : (
        posts.map((post) => (
          <Post
            key={post._id}
            post={post}
            currentUser={currentUser}
            onDelete={handleDeletePost}
            onLike={handleLikePost}
            onComment={handleCommentPost}
          />
        ))
      )}
    </div>
  );
};

export default Profile;
