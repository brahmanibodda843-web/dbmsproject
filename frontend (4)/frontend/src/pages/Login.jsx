import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { backendAPI } from "../services/api";

export default function Login() {
  const [isRegisterMode, setIsRegisterMode] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  const handleFormSubmission = async (e) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email || !password || (isRegisterMode && !name)) {
      setErrorMessage("Please fill out all required fields.");
      return;
    }

    try {
      if (isRegisterMode) {
        const registrationPayload = { name, email, password, role: "USER" };
        await backendAPI.post("/users/register", registrationPayload); 
        alert("Registration successful! Please log in with your new credentials.");
        setIsRegisterMode(false);
        setName("");
        setPassword("");
      } else {
        const loginPayload = { email, password };
        const response = await backendAPI.post("/users/login", loginPayload);
        
        if (response.data) {
          const user = response.data;
          
          // CRITICAL FIXED KEYS: Clear out old items and explicitly assign these exact strings
          localStorage.clear();
          localStorage.setItem("role", user.role || "USER");
          localStorage.setItem("userId", user.id || "1");
          localStorage.setItem("userName", user.name || "Student");
          localStorage.setItem("token", "true"); // Forces Navbar to evaluate isAuthenticated as true

          if (user.role === "ADMIN") {
            navigate("/admin");
          } else {
            // Directs standard logged-in users straight to the new 3-portal grid layout
            navigate("/topics");
          }
        } else {
          setErrorMessage("Invalid credentials response format from system backend.");
        }
      }
    } catch (err) {
      console.error(err);
      if (err.response && err.response.data) {
        setErrorMessage(typeof err.response.data === "string" ? err.response.data : "Authentication operation failed.");
      } else {
        setErrorMessage("Connection failure. Is your Spring Boot app running on port 9001?");
      }
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", background: "#0b0f19" }}>
      <div className="card" style={{ width: "100%", maxWidth: "420px", padding: "40px 30px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "8px", color: "#fff" }}>
          {isRegisterMode ? "Create New Account" : "Welcome Back"}
        </h2>
        <p style={{ textAlign: "center", color: "#64748b", margin: "0 0 24px 0", fontSize: "0.9rem" }}>
          {isRegisterMode ? "Join the onboarding system gateway" : "Sign in to access your modules platform"}
        </p>

        {errorMessage && (
          <div style={{ background: "rgba(239, 68, 68, 0.1)", border: "1px solid #ef4444", color: "#f87171", padding: "12px", borderRadius: "8px", marginBottom: "20px", fontSize: "0.85rem", textAlign: "center" }}>
            ⚠️ {errorMessage}
          </div>
        )}

        <form onSubmit={handleFormSubmission} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {isRegisterMode && (
            <div>
              <label style={{ display: "block", marginBottom: "6px", color: "#94a3b8", fontSize: "0.85rem" }}>Full Name</label>
              <input type="text" placeholder="Enter your name" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}

          <div>
            <label style={{ display: "block", marginBottom: "6px", color: "#94a3b8", fontSize: "0.85rem" }}>Email Address</label>
            <input type="email" placeholder="name@domain.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div>
            <label style={{ display: "block", marginBottom: "6px", color: "#94a3b8", fontSize: "0.85rem" }}>Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="submit" style={{ width: "100%", marginTop: "10px", padding: "12px" }}>
            {isRegisterMode ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.85rem", color: "#94a3b8" }}>
          {isRegisterMode ? "Already have an account? " : "New to the platform? "}
          <span 
            onClick={() => { setIsRegisterMode(!isRegisterMode); setErrorMessage(""); }} 
            style={{ color: "#06b6d4", cursor: "pointer", fontWeight: "600", textDecoration: "underline" }}
          >
            {isRegisterMode ? "Sign In Here" : "Create an Account"}
          </span>
        </div>
      </div>
    </div>
  );
}