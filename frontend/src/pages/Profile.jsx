import React, { useEffect, useState } from "react";
import { fetchUserProfile } from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { token, user } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const getProfile = async () => {
      try {
        const res = await fetchUserProfile(user._id, token);
        setProfile(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    getProfile();
  }, [token, user._id]);

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div>
      <h1>{profile.username}'s Profile</h1>
      <p>Email: {profile.email}</p>
      <h3>Review History</h3>
      <ul>
        {profile.reviews.map((rev) => (
          <li key={rev._id}>
            {rev.movieTitle}: {rev.rating} ⭐ — {rev.reviewText}
          </li>
        ))}
      </ul>
    </div>
  );
}
