import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Post = ({ post, currentUser, onDelete, onLike, onComment }) => {
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      try {
        await axios.delete(`/api/posts/${post._id}`);
        onDelete(post._id);
      } catch (error) {
        console.error("Error deleting post:", error);
      }
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    await onComment(post._id, commentText);
    setCommentText("");
  };

  const isLiked = post.likes.includes(currentUser.id);
  const canDelete = post.user._id === currentUser.id;

  return (
    <div className="post">
      <div className="post-header">
        <div>
          <Link to={`/profile/${post.user._id}`} className="post-user">
            {post.user.username}
          </Link>
          <div className="post-date">
            {new Date(post.createdAt).toLocaleDateString()}
          </div>
        </div>
        {canDelete && (
          <button
            onClick={handleDelete}
            className="btn btn-secondary"
            style={{ fontSize: "12px", padding: "4px 8px" }}
          >
            Delete
          </button>
        )}
      </div>

      <p>{post.text}</p>

      {post.image && (
        <img src={`/uploads/${post.image}`} alt="Post" className="post-image" />
      )}

      <div className="post-actions">
        <button
          onClick={() => onLike(post._id)}
          className={`like-btn ${isLiked ? "liked" : ""}`}
        >
          👍 {post.likes.length} {post.likes.length === 1 ? "like" : "likes"}
        </button>

        <button
          onClick={() => setShowComments(!showComments)}
          className="like-btn"
        >
          💬 {post.comments.length}{" "}
          {post.comments.length === 1 ? "comment" : "comments"}
        </button>
      </div>

      {showComments && (
        <div className="comments">
          {post.comments.map((comment, index) => (
            <div key={index} className="comment">
              <strong>{comment.user.username}</strong>: {comment.text}
            </div>
          ))}

          <form onSubmit={handleComment} className="comment-form">
            <input
              type="text"
              placeholder="Write a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className="comment-input"
            />
            <button type="submit" className="btn btn-primary">
              Post
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default Post;
