import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

const Navbar = ({ user, setUser }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const handleSearch = async (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.length > 0) {
      try {
        const response = await axios.get(`/api/users/search?query=${query}`);
        setSearchResults(response.data);
      } catch (error) {
        console.error("Search error:", error);
      }
    } else {
      setSearchResults([]);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" style={{ textDecoration: "none" }}>
        <h1>Social Platform</h1>
      </Link>

      <div style={{ position: "relative", width: "300px" }}>
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={handleSearch}
          className="form-control"
        />
        {searchResults.length > 0 && (
          <div
            className="user-list"
            style={{
              position: "absolute",
              top: "100%",
              width: "100%",
              zIndex: 1000,
            }}
          >
            {searchResults.map((searchUser) => (
              <div key={searchUser._id} className="user-item">
                <Link
                  to={`/profile/${searchUser._id}`}
                  onClick={() => {
                    setSearchQuery("");
                    setSearchResults([]);
                  }}
                  style={{ textDecoration: "none", color: "inherit" }}
                >
                  {searchUser.username}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="navbar-right">
        <Link to={`/profile/${user.id}`} style={{ textDecoration: "none" }}>
          <span>{user.username}</span>
        </Link>
        <button onClick={handleLogout} className="btn btn-secondary">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
