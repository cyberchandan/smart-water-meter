import { useState, useEffect } from "react";
import { profileData } from "../data/mockData.jsx";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(profileData);
  const [photo, setPhoto] = useState("");

  // load profile + photo on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem("profileData");
    const savedPhoto = localStorage.getItem("profilePhoto");

    if (savedProfile) {
      setFormData(JSON.parse(savedProfile));
    }

    if (savedPhoto) {
      setPhoto(savedPhoto);
    }
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setPhoto(reader.result);
      localStorage.setItem("profilePhoto", reader.result);
    };
    reader.readAsDataURL(file);
  }

  function handleSave() {
    localStorage.setItem("profileData", JSON.stringify(formData));
    setIsEditing(false);
  }

  function handleCancel() {
    const savedProfile = localStorage.getItem("profileData");
    setFormData(savedProfile ? JSON.parse(savedProfile) : profileData);
    setIsEditing(false);
  }

  return (
    <div className="page">
      <div className="profile-header">
        <h2>My Profile</h2>

        {!isEditing ? (
          <button className="edit-btn" onClick={() => setIsEditing(true)}>
            Edit Profile
          </button>
        ) : (
          <div>
            <button className="edit-btn" onClick={handleSave}>
              Save
            </button>
            <button className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        )}
      </div>

      <div className="profile-card">
        <div className="avatar">
          <img
            src={photo || "/default-user.png"}
            alt="Profile"
            className="profile-avatar"
          />

          {isEditing && (
            <input type="file" accept="image/*" onChange={handlePhotoChange} />
          )}
        </div>

        <div className="profile-info">
          {isEditing ? (
            <>
              <input name="name" value={formData.name} onChange={handleChange} />
              <input name="meterId" value={formData.meterId} onChange={handleChange} />
              <input name="consumerId" value={formData.consumerId} onChange={handleChange} />
              <input name="mobile" value={formData.mobile} onChange={handleChange} />
              <input name="address" value={formData.address} onChange={handleChange} />
            </>
          ) : (
            <>
              <p><strong>Name:</strong> {formData.name}</p>
              <p><strong>Meter ID:</strong> {formData.meterId}</p>
              <p><strong>Consumer ID:</strong> {formData.consumerId}</p>
              <p><strong>Mobile:</strong> {formData.mobile}</p>
              <p><strong>Address:</strong> {formData.address}</p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
