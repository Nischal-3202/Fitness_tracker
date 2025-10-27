import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ ADD THIS!
import { auth, db } from "../firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import "./SignupWizard.css";

import step1Image from "./step1.png";
import step2Image from "./step2.png";
import step3Image from "./step3.png";

function SignupWizard() {
  const navigate = useNavigate(); // ✅ INITIATE NAVIGATOR
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    sex: "",
    height: "",
    weight: "",
    activityLevel: "",
    emailOrPhone: "",
    password: "",
    consent: false,
    unitSystem: "metric",
    heightFeet: "",
    heightInches: "",
    weightLbs: ""
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleNext = () => {
    if (currentStep === 2 && formData.unitSystem === "imperial") {
      const feet = parseFloat(formData.heightFeet) || 0;
      const inches = parseFloat(formData.heightInches) || 0;
      const totalInches = feet * 12 + inches;
      const convertedHeight = totalInches * 2.54;

      const weightLbs = parseFloat(formData.weightLbs) || 0;
      const convertedWeight = weightLbs * 0.453592;

      setFormData(prev => ({
        ...prev,
        height: convertedHeight.toFixed(1),
        weight: convertedWeight.toFixed(1)
      }));
    }
    setCurrentStep(prev => prev + 1);
  };

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.emailOrPhone,
        formData.password
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        fullname: formData.name,
        age: formData.age,
        sex: formData.sex,
        height: formData.height,
        weight: formData.weight,
        activityLevel: formData.activityLevel,
        emailOrPhone: formData.emailOrPhone,
        unitSystem: formData.unitSystem,
      });

      const profileData = {
        fullName: formData.name,
        age: formData.age,
        sex: formData.sex,
        height: formData.height,
        weight: formData.weight,
        activityLevel: formData.activityLevel,
        emailOrPhone: formData.emailOrPhone,
        unitSystem: formData.unitSystem,
      };

      localStorage.setItem("userData", JSON.stringify(profileData));
      localStorage.setItem("accountData", JSON.stringify(profileData));
      alert("Sign-up Complete!");
      navigate("/login");
    } catch (error) {
      console.error("Signup error:", error);
      alert("Signup failed: " + error.message);
    }
  };

  let backgroundImage = step1Image;
  if (currentStep === 2) backgroundImage = step2Image;
  if (currentStep === 3) backgroundImage = step3Image;

  return (
    <div
      className={`wizard-container ${
        formData.sex === "Male"
          ? "male-theme"
          : formData.sex === "Female"
          ? "female-theme"
          : ""
      }`}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="overlay"></div>
      <div className="form-content">
        <form onSubmit={handleSubmit}>
          {currentStep === 1 && (
            <StepOne formData={formData} handleChange={handleChange} />
          )}
          {currentStep === 2 && (
            <StepTwo formData={formData} handleChange={handleChange} />
          )}
          {currentStep === 3 && (
            <StepThree formData={formData} handleChange={handleChange} />
          )}
          {currentStep === 4 && (
            <Confirmation formData={formData} />
          )}

          <div className="button-row">
            {currentStep > 1 && currentStep <= 4 && (
              <button type="button" className="nav-button" onClick={handleBack}>
                Back
              </button>
            )}
            {currentStep < 4 && (
              <button type="button" className="nav-button" onClick={handleNext}>
                Next
              </button>
            )}
            {currentStep === 4 && (
              <button type="submit" className="submit-button">
                Submit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

// STEP 1: Basic Info
function StepOne({ formData, handleChange }) {
  return (
    <div>
      <h2>Welcome! Let's get started</h2>
      <p>Enter your basic details</p>
      <div className="form-group">
        <label>Name:</label>
        <input
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
          type="text"
        />
      </div>
      <div className="form-group">
        <label>Age:</label>
        <input
          name="age"
          value={formData.age}
          onChange={handleChange}
          required
          type="number"
        />
      </div>
      <div className="form-group">
        <label>Sex:</label>
        <select name="sex" value={formData.sex} onChange={handleChange} required>
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
      </div>
    </div>
  );
}

// STEP 2: Physical Attributes
function StepTwo({ formData, handleChange }) {
  return (
    <div>
      <h2>Physical Info</h2>
      <p>Please enter your height and weight</p>
      {/* Unit System Selector */}
      <div className="form-group">
        <label>Unit System:</label>
        <select
          name="unitSystem"
          value={formData.unitSystem}
          onChange={handleChange}
          required
        >
          <option value="metric">Metric (cm, kg)</option>
          <option value="imperial">Imperial (ft/in, lbs)</option>
        </select>
      </div>

      {formData.unitSystem === "metric" ? (
        <>
          <div className="form-group">
            <label>Height (cm):</label>
            <input
              name="height"
              value={formData.height}
              onChange={handleChange}
              required
              type="number"
            />
          </div>
          <div className="form-group">
            <label>Weight (kg):</label>
            <input
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              required
              type="number"
            />
          </div>
        </>
      ) : (
        <>
          <div className="form-group">
            <label>Height:</label>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <input
                name="heightFeet"
                value={formData.heightFeet}
                onChange={handleChange}
                required
                type="number"
                placeholder="ft"
              />
              <input
                name="heightInches"
                value={formData.heightInches}
                onChange={handleChange}
                required
                type="number"
                placeholder="in"
              />
            </div>
          </div>
          <div className="form-group">
            <label>Weight (lbs):</label>
            <input
              name="weightLbs"
              value={formData.weightLbs}
              onChange={handleChange}
              required
              type="number"
            />
          </div>
        </>
      )}
    </div>
  );
}

// STEP 3: Lifestyle & Contact
function StepThree({ formData, handleChange }) {
  return (
    <div>
      <h2>Lifestyle & Contact</h2>
      <p>Almost done! Provide your activity level and contact info.</p>
      <div className="form-group">
        <label>Activity Level:</label>
        <select
          name="activityLevel"
          value={formData.activityLevel}
          onChange={handleChange}
          required
        >
          <option value="">Select</option>
          <option value="Active">Active</option>
          <option value="Passive">Passive</option>
        </select>
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input
          name="emailOrPhone"
          value={formData.emailOrPhone}
          onChange={handleChange}
          required
          type="email"
        />
      </div>
      <div className="form-group">
        <label>Password:</label>
        <input
          name="password"
          value={formData.password}
          onChange={handleChange}
          required
          type="password"
        />
      </div>
      <div className="form-group checkbox-group">
        <input
          type="checkbox"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          required
        />
        <label>I agree to the terms and conditions</label>
      </div>
    </div>
  );
}

// STEP 4: Confirmation
function Confirmation({ formData }) {
  return (
    <div>
      <h2>Confirm Your Details</h2>
      <ul>
        <li><strong>Name:</strong> {formData.name}</li>
        <li><strong>Age:</strong> {formData.age}</li>
        <li><strong>Sex:</strong> {formData.sex}</li>
        <li><strong>Height:</strong> {formData.height} cm</li>
        <li><strong>Weight:</strong> {formData.weight} kg</li>
        <li><strong>Activity Level:</strong> {formData.activityLevel}</li>
        <li><strong>Email:</strong> {formData.emailOrPhone}</li>
      </ul>
      <p>If everything looks good, click Submit!</p>
    </div>
  );
}

export default SignupWizard;