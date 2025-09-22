import React, { useState } from "react";
import axios from "axios";

const CreatePost = ({ onNewPost }) => {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    const formData = new FormData();
    formData.append("text", text);
    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await axios.post("/api/posts", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      onNewPost(response.data);
      setText("");
      setImage(null);
    } catch (error) {
      console.error("Error creating post:", error);
    }
    setLoading(false);
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <textarea
        className="form-control"
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="3"
        style={{ marginBottom: "15px", resize: "vertical" }}
        required
      />
      <div style={{ marginBottom: "15px" }}>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          className="form-control"
        />
      </div>
      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading || !text.trim()}
      >
        {loading ? "Posting..." : "Post"}
      </button>
    </form>
  );
};

export default CreatePost;
