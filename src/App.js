import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import SignupWizard from "./components/SignupWizard";
import Dashboard from "./components/Dashboard";
import Account from "./components/Account";

function App() {
  return (
    <Router>
      <AppRoutes />
    </Router>
  );
}

// We move the Routes logic into a separate component to use `useNavigate`
function AppRoutes() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();           // Clear user data or token if stored
    navigate("/login");             // Navigate back to Login ("/login" path)
  };

  return (
<Routes>
  <Route path="/" element={<Login />} />
  <Route path="/login" element={<Login />} />
  <Route path="/signup" element={<SignupWizard />} />
  <Route path="/dashboard" element={<Dashboard onLogout={handleLogout} />} />
  <Route path="/account" element={<Account />} />
</Routes>
  );
}

export default App