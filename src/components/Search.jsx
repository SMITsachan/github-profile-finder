import React, { useState } from "react";
import styles from "./Search.module.css";

const Search = ({ onSearch }) => {
  const [inputValue, setInputValue] = useState("");

  function handleSearch() {
    if (inputValue.trim() === "") return;
    onSearch(inputValue);
  }

  return (
    <div className={styles.searchBar}>
      <input
        className={styles.input}
        type="text"
        value={inputValue}
        placeholder="Enter github userName"
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && handleSearch()}
      />
      <button className={styles.button} onClick={handleSearch}>
        Search
      </button>
    </div>
  );
};

export default Search;
