import React, { useState } from "react";
import { FaSearch } from "react-icons/fa";

const SearchBar = ({ onSearch }) => {
  const [input, setInput] = useState("");

  const handleSearch = () => {
    onSearch(input.trim());
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.searchBox}>
        <FaSearch style={styles.icon} />

        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search users, email, phone..."
          style={styles.input}
        />
      </div>

      <button onClick={handleSearch} style={styles.button}>
        Search
      </button>
    </div>
  );
};

export default SearchBar;

// ---------- Styles ----------
const styles = {
  container: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    padding: "10px",
    background: "#f5f6fa",
    borderRadius: "10px",
    maxWidth: "500px",
  },

  searchBox: {
    display: "flex",
    alignItems: "center",
    flex: 1,
    background: "#fff",
    padding: "10px 12px",
    borderRadius: "8px",
    border: "1px solid #ddd",
  },

  icon: {
    color: "#888",
    marginRight: "8px",
  },

  input: {
    border: "none",
    outline: "none",
    width: "100%",
    fontSize: "14px",
  },

  button: {
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "500",
  },
};