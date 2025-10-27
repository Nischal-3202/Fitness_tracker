import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Account.css';
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";

const Account = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    sex: '',
    weight: '',
    height: '',
    email: '',
  });

  useEffect(() => {
    const savedData = JSON.parse(localStorage.getItem('accountData')) || {};
    if (savedData) setFormData(savedData);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const user = auth.currentUser;
      if (!user) throw new Error("No authenticated user.");

      await setDoc(doc(db, "users", user.uid), formData, { merge: true });
      localStorage.setItem("accountData", JSON.stringify(formData));
      alert("Changes saved successfully!");
    } catch (err) {
      console.error("Error saving to Firestore:", err);
      alert("Failed to save changes.");
    }
  };

  return (
    <div className="account-container dashboard-theme">
      <div className="avatar-circle centered-avatar">
        <img src="/default-avatar.png" alt="Default Avatar" className="default-avatar" />
      </div>
      <h2>My Account</h2>

      <div className="form-fields">
        <input type="text" name="fullName" placeholder="Full Name" value={formData.fullname || ''} onChange={handleChange} />
        <small>Your full legal name</small>

        <input type="number" name="age" placeholder="Age" value={formData.age} onChange={handleChange} />
        <small>Your age in years</small>

        <select name="sex" value={formData.sex} onChange={handleChange}>
          <option value="">Select Sex</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <small>Your gender identity</small>

        <input type="number" name="weight" placeholder="Weight (kg)" value={formData.weight} onChange={handleChange} />
        <small>Your body weight in kilograms</small>

        <input type="number" name="height" placeholder="Height (cm)" value={formData.height} onChange={handleChange} />
        <small>Your height in centimeters</small>

      </div>

      <div className="form-actions">
        <button className="back-btn" onClick={() => navigate('/dashboard')}>Back to Dashboard</button>
        <button className="save-btn" onClick={handleSave}>Save Changes</button>
      </div>
    </div>
  );
};

export default Account;
