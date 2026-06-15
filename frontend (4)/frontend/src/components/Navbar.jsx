import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const isAuthenticated = !!token && !!role;

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "24px 60px",
      background: "rgba(9, 13, 22, 0.7)",
      backdropFilter: "blur(20px)",
      borderBottom: "1px solid rgba(255,255,255,0.06)",
      position: "sticky",
      top: 0,
      zIndex: 1000
    }}>
      <div 
        style={{ fontSize: "1.5rem", fontWeight: "900", color: "#06b6d4", letterSpacing: "-0.5px", cursor: "pointer" }}
        onClick={() => navigate(isAuthenticated ? (role === "ADMIN" ? "/admin" : "/topics") : "/")}
      >
        🌐 ONBOARD<span style={{ color: "#fff" }}>STREAM</span>
      </div>
      
      <div style={{ display: "flex", alignItems: "center", gap: "32px" }}>
        {!isAuthenticated ? (
          <>
            <Link to="/" style={{ color: "#94a3b8", textDecoration: "none", fontWeight: "700" }}>Login</Link>
            <Link to="/register" style={{ color: "#94a3b8", textDecoration: "none", fontWeight: "700" }}>Register</Link>
          </>
        ) : (
          <>
            {role === "USER" && (
              <>
                <Link to="/role" style={{ color: "#cbd5e1", textDecoration: "none", fontWeight: "600" }}>Career Path</Link>
                <Link to="/topics" style={{ color: "#cbd5e1", textDecoration: "none", fontWeight: "600" }}>Syllabus Hub</Link>
                <Link to="/dashboard" style={{ color: "#cbd5e1", textDecoration: "none", fontWeight: "600" }}>My Progress</Link>
              </>
            )}

            {role === "ADMIN" && (
              <span style={{ color: "#a855f7", fontWeight: "800", textTransform: "uppercase", fontSize: "0.85rem", letterSpacing: "1px", background: "rgba(168,85,247,0.1)", padding: "6px 12px", borderRadius: "8px" }}>
                🛡️ Admin Terminal Active
              </span>
            )}

            <button onClick={logout} className="btn-danger" style={{ padding: "10px 20px", fontSize: "0.85rem", fontWeight: "700" }}>
              Disconnect
            </button>
          </>
        )}
      </div>
    </nav>
  );
}