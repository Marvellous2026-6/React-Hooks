import { useState, useEffect } from 'react';
import './ProfileCard.css';

function ProfileCard() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timerId = setTimeout(() => {
      setProfile({
        name: 'Ada Lovelace',
        email: 'adaigwe@.com',
        city: 'New York',
      });
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timerId);
  }, []);

  if (loading) {
    return (
      <div className="profile-card">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="profile-card">
      <h2>{profile.name}</h2>
      <p>Email: {profile.email}</p>
      <p>City: {profile.city}</p>
    </div>
  );
}

export default ProfileCard;