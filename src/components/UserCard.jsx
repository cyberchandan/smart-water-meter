import { useEffect, useState } from "react";
import { userData } from "../data/mockData";

export default function UserCard() {
  const [photo, setPhoto] = useState("");

  useEffect(() => {
    const savedPhoto = localStorage.getItem("profilePhoto");
    if (savedPhoto) {
      setPhoto(savedPhoto);
    }
  }, []);

  return (
    <div className="user-card">
      <div className="user-avatar">
        <img
          src={photo || "/default-user.png"}
          alt="Profile"
          className="profile-avatar"
        />
      </div>

      <div className="user-info">
        <h3>{userData.name}</h3>
        <p>{userData.category}</p>

        <div className="user-tags">
          <span>Meter {userData.meterNo}</span>
          <span>{userData.status}</span>
        </div>
      </div>
    </div>
  );
}
