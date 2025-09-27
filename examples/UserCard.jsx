import React, { useState, useEffect } from 'react';

const UserCard = ({ userId }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Bug 1: Missing dependency array causes infinite re-renders
    fetchUser();
  });

  const fetchUser = async () => {
    try {
      const response = await fetch(`/api/users/${userId}`);
      const userData = await response.json();
      setUser(userData);
      setLoading(false);
    } catch (error) {
      // Bug 2: Error not handled properly - loading state never cleared
      console.error('Error fetching user:', error);
    }
  };

  const handleFollow = () => {
    // Bug 3: Accessing nested property without null check
    if (user.profile.isFollowable) {
      console.log(`Following ${user.name}`);
    }
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="user-card">
      <img src={user.avatar} alt="User avatar" />
      <h3>{user.name}</h3>
      <p>{user.email}</p>
      <button onClick={handleFollow}>
        Follow
      </button>
    </div>
  );
};

export default UserCard;