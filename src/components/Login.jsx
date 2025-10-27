import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Fetch user profile from Firestore
      const docRef = doc(db, "users", user.uid);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const profileData = docSnap.data();
        localStorage.setItem("userData", JSON.stringify(profileData));
        localStorage.setItem("accountData", JSON.stringify(profileData));
        navigate("/dashboard");
      } else {
        setError("Profile data not found.");
      }
    } catch (err) {
      console.error("Login error:", err.code, err.message);
      setError(err.message);  // Or use err.code for debugging
    }
  };

  return (
    <div className="signup-wrapper">
      <div className="signup-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          {error && <p className="error-text">{error}</p>}
          <button type="submit">Login</button>
        </form>
        <p className="form-footer">
          Not registered? <Link to="/signup">Sign up now</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;