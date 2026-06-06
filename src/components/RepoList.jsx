import React, { useEffect, useState } from "react";
import styles from "./RepoList.module.css";

const RepoList = ({ username }) => {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`,
    )
      .then((res) => res.json())
      .then((data) => {
        setRepos(data);
        setLoading(false);
      });
  }, [username]);

  if (loading) return <p className={styles.loading}> Loading repos...</p>;
  return (
    <div className={styles.repoList}>
      <h3 className={styles.title}>Recent Repositories</h3>
      {repos.map((repo) => (
        <div key={repo.id} className={styles.repoCard}>
          <a
            className={styles.repoLink}
            href={repo.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {repo.name}
          </a>
          <p className={styles.description}>{repo.description}</p>
          <div className={styles.meta}>
            <span className={styles.stars}> {repo.stargazers_count}</span>
            <span className={styles.lang}>🌟 | {repo.language}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RepoList;
