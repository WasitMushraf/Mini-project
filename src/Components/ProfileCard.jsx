import React, { useState } from 'react';
import './ProfileCard.css'; // CSS file import ki

function ProfileCard({ name, role, email, image }) {
  // Followers count karne ke liye state
  const [followers, setFollowers] = useState(0);

  return (
    <div className="profile-card">
      <img src={image} alt="Profile" className="profile-img" />
      <h2>{name}</h2>
      <h3>{role}</h3>
      <p>{email}</p>
      
      <div className="followers-section">
        <p>Followers: <strong>{followers}</strong></p>
        <button onClick={() => setFollowers(followers + 1)}>
          Follow Me
        </button>
      </div>
    </div>
  );
}

export default ProfileCard;