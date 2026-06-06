import { useState } from "react";
import Search from "./components/Search";
import ProfileCard from "./components/ProfileCard";
import styles from "./App.module.css";

function App() {
  const [searchInput, setSearchInput] = useState("");

  const handleSearch = (username) => {
    setSearchInput(username);
  };

  return (
    <div className={styles.app}>
      <h1 className={styles.title}>GitHub Profile Finder</h1>
      <Search onSearch={handleSearch} />
      {searchInput && <ProfileCard username={searchInput} />}
    </div>
  );
}

export default App;
