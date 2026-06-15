import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { backendAPI } from "../services/api";

export default function Dashboard() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pullStudentProgressLedger();
  }, []);

  const pullStudentProgressLedger = async () => {
    try {
      const storedUserId = localStorage.getItem("userId");
      const res = await backendAPI.get("/progress");
      const allProgressData = res?.data || [];
      
      if (storedUserId) {
        const filtered = allProgressData.filter(p => String(p.userId) === String(storedUserId));
        setProgress(filtered);
      } else {
        setProgress(allProgressData);
      }
    } catch {
      setProgress([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container" style={{ color: "#fff", padding: "30px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}>
        <div>
          <h2 style={{ margin: 0 }}>Your Learning Progress Analytics Matrix</h2>
          <p style={{ color: "#94a3b8", margin: "4px 0 0 0" }}>Track your completed metrics and server validation logs.</p>
        </div>
        <button 
          onClick={() => navigate("/topics")} 
          style={{ background: "#06b6d4", color: "#fff", border: "none", padding: "12px 24px", borderRadius: "10px", fontWeight: "700", cursor: "pointer" }}
        >
          📂 Open 3-Portal Study Hub
        </button>
      </div>

      {loading && <p style={{ color: "#06b6d4" }}>Synchronizing database matrix logs...</p>}

      {!loading && progress.length === 0 && (
        <div className="card" style={{ textAlign: "center", borderStyle: "dashed", padding: "40px" }}>
          <h4>No Completed Milestones Discovered</h4>
          <p style={{ color: "#94a3b8" }}>Head into the Syllabus Hub workspace view to review chapters and log your metrics parameters!</p>
        </div>
      )}

      <div className="grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
        {progress.map((p) => (
          <div className="card" key={p.id} style={{ borderLeft: "4px solid #10b981", display: "flex", flexDirection: "column", gap: "10px", margin: 0 }}>
            <span style={{ fontSize: "0.75rem", color: "#64748b", fontWeight: "700" }}>LOG RECORD INDEX: #{p.id}</span>
            <h3 style={{ margin: 0, fontSize: "1.1rem" }}>Completed Track ID: <span style={{ color: "#06b6d4" }}>{p.topicId}</span></h3>
            <div style={{ marginTop: "10px" }}>
              <span className="badge badge-success" style={{ background: "rgba(16,185,129,0.15)", color: "#10b981", padding: "4px 8px", borderRadius: "4px" }}>
                {p.status || "Completed Verified"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}