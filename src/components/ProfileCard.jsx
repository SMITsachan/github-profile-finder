import React, { useEffect, useState } from "react";
import Loader from "./Loader";
import RepoList from "./RepoList";
import styles from "./ProfileCard.module.css";

const ProfileCard = ({ username }) => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setProfile(null);
    setError("");

    fetch(`https://api.github.com/users/${username}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.message == "Not Found") {
          setError("User Not Found");
        } else {
          setProfile(data);
        }
        setLoading(false);
      });
  }, [username]);

  if (loading) return <Loader />;
  if (error) return <p>{error}</p>;
  if (!profile) return null;

  return (
    <div className={styles.profileCard}>
      <img
        className={styles.avatar}
        src={profile.avatar_url}
        alt={profile.login}
      />
      <h2 className={styles.name}>{profile.name}</h2>
      <p className={styles.bio}>{profile.bio}</p>
      <div className={styles.stats}>
        <p>Followers : {profile.followers}</p>
        <p>Following : {profile.following}</p>
        <p>Public Repos : {profile.public_repos}</p>
      </div>
      <div className={styles.repoListContainer}>
        <RepoList username={username} />
      </div>
    </div>
  );
};

export default ProfileCard;
