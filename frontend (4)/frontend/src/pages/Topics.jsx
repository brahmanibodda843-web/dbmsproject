import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { backendAPI } from "../services/api";

export default function Topics() {
  const navigate = useNavigate();
  
  // Track which portal grid is currently active (1, 2, or 3)
  const [activePortal, setActivePortal] = useState(1);

  // Data State Management
  const [topics, setTopics] = useState([]);
  const [activeCourseId, setActiveCourseId] = useState(null);
  const [subtopics, setSubtopics] = useState([]);
  const [modules, setModules] = useState([]);
  const [quiz, setQuiz] = useState([]);
  const [userProgressLogs, setUserProgressLogs] = useState([]);

  // Quiz States
  const [answers, setAnswers] = useState({});
  const [quizChecked, setQuizChecked] = useState(false);

  useEffect(() => {
    fetchActiveTracks();
    fetchUserProgress();
  }, []);

  const fetchActiveTracks = async () => {
    try {
      const res = await backendAPI.get("/topics");
      const courseData = res.data || [];
      setTopics(courseData);
      if (courseData.length > 0) {
        handleInspectCourseDetails(courseData[0].id);
      }
    } catch (err) {
      console.error("Failed to fetch topics", err);
    }
  };

  const fetchUserProgress = async () => {
    try {
      const storedUserId = localStorage.getItem("userId");
      const res = await backendAPI.get("/progress");
      const allProgress = res.data || [];
      
      if (storedUserId) {
        const filtered = allProgress.filter(p => String(p.userId) === String(storedUserId));
        setUserProgressLogs(filtered);
      } else {
        setUserProgressLogs(allProgress);
      }
    } catch (err) {
      console.error("Failed to sync personal progress metrics", err);
    }
  };

  const handleInspectCourseDetails = async (topicId) => {
    setActiveCourseId(topicId);
    setQuizChecked(false);
    setAnswers({});

    try {
      const subRes = await backendAPI.get(`/topics/${topicId}/subtopics`);
      setSubtopics(subRes.data || []);

      const modRes = await backendAPI.get(`/topics/${topicId}/modules`);
      setModules(modRes.data || []);

      const quizRes = await backendAPI.get(`/topics/${topicId}/quiz`);
      setQuiz(quizRes.data || []);
    } catch (err) {
      console.error("Error pulling details:", err);
    }
  };

  const logMilestoneProgress = async (id) => {
    const storedUserId = localStorage.getItem("userId");
    const activeUserId = storedUserId ? parseInt(storedUserId, 10) : 1;

    try {
      await backendAPI.post("/progress", {
        userId: activeUserId, 
        topicId: parseInt(id, 10),
        status: "Completed"
      });
      alert("Milestone progress logged successfully!");
      fetchUserProgress();
    } catch {
      alert("Failed to sync progress metrics.");
    }
  };

  const handleLocalDisconnect = () => {
    localStorage.clear();
    navigate("/");
  };

  const isCourseCompleted = (courseId) => {
    return userProgressLogs.some(p => parseInt(p.topicId, 10) === parseInt(courseId, 10));
  };

  return (
    <div style={{ background: "#070a12", minHeight: "100vh", color: "#fff", padding: "24px" }}>
      
      {/* HEADER SECTION */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        marginBottom: "24px",
        background: "rgba(255,255,255,0.02)",
        padding: "16px 24px",
        borderRadius: "16px",
        border: "1px solid rgba(255,255,255,0.05)"
      }}>
        <div>
          <h1 style={{ fontSize: "1.5rem", margin: 0, color: "#fff" }}>Workspace Management Terminal</h1>
          <p style={{ margin: "4px 0 0 0", color: "#64748b", fontSize: "0.85rem" }}>
            Active Student Profile: <span style={{ color: "#06b6d4", fontWeight: "700" }}>{localStorage.getItem("userName") || "Student"}</span>
          </p>
        </div>
        <button 
          onClick={handleLocalDisconnect} 
          style={{ background: "linear-gradient(135deg, #ef4444, #dc2626)", color: "#fff", border: "none", padding: "10px 20px", borderRadius: "10px", fontWeight: "700", cursor: "pointer" }}
        >
          🛑 Logout Account
        </button>
      </div>

      {/* PORTAL SELECTOR GRID SWITCHES */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginBottom: "30px" }}>
        <button 
          onClick={() => setActivePortal(1)}
          style={{
            background: activePortal === 1 ? "#06b6d4" : "rgba(255,255,255,0.03)",
            color: activePortal === 1 ? "#000" : "#fff",
            border: activePortal === 1 ? "1px solid #06b6d4" : "1px solid rgba(255,255,255,0.08)",
            padding: "16px", borderRadius: "12px", fontSize: "1rem", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
          }}
        >
          📚 Portal 1: Course Hub & Viewing
        </button>

        <button 
          onClick={() => setActivePortal(2)}
          style={{
            background: activePortal === 2 ? "#a855f7" : "rgba(255,255,255,0.03)",
            color: activePortal === 2 ? "#000" : "#fff",
            border: activePortal === 2 ? "1px solid #a855f7" : "1px solid rgba(255,255,255,0.08)",
            padding: "16px", borderRadius: "12px", fontSize: "1rem", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
          }}
        >
          📖 Portal 2: Study Material & Progress
        </button>

        <button 
          onClick={() => setActivePortal(3)}
          style={{
            background: activePortal === 3 ? "#f43f5e" : "rgba(255,255,255,0.03)",
            color: activePortal === 3 ? "#000" : "#fff",
            border: activePortal === 3 ? "1px solid #f43f5e" : "1px solid rgba(255,255,255,0.08)",
            padding: "16px", borderRadius: "12px", fontSize: "1rem", fontWeight: "700", cursor: "pointer", transition: "all 0.2s ease"
          }}
        >
          🧠 Portal 3: Complete Evaluation Quiz
        </button>
      </div>

      {/* ACTIVE PORTAL DISPLAY CONTROLLER */}
      <div style={{ background: "rgba(30, 41, 59, 0.2)", padding: "24px", borderRadius: "20px", border: "1px solid rgba(255,255,255,0.05)", minHeight: "50vh" }}>
        
        {/* ================= PORTAL 1: VIEW COURSES ================= */}
        {activePortal === 1 && (
          <div>
            <h3 style={{ margin: "0 0 6px 0", color: "#06b6d4" }}>Active Syllabus Directory</h3>
            <p style={{ color: "#94a3b8", fontSize: "0.85rem", marginBottom: "20px" }}>Click on any course below to configure your active learning workspace path:</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "16px" }}>
              {topics.map(t => {
                const isDone = isCourseCompleted(t.id);
                const isSelected = activeCourseId === t.id;
                return (
                  <div 
                    key={t.id} 
                    onClick={() => handleInspectCourseDetails(t.id)}
                    style={{
                      background: isSelected ? "rgba(6,182,212,0.12)" : "rgba(255,255,255,0.02)",
                      border: isSelected ? "1px solid #06b6d4" : "1px solid rgba(255,255,255,0.06)",
                      padding: "20px", borderRadius: "14px", cursor: "pointer"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h4 style={{ margin: 0, color: isSelected ? "#06b6d4" : "#fff" }}>{t.title}</h4>
                      {isDone && <span style={{ background: "rgba(16,185,129,0.2)", color: "#10b981", fontSize: "0.7rem", padding: "4px 8px", borderRadius: "6px", fontWeight: "800" }}>✓ COMPLETED</span>}
                    </div>
                    <p style={{ color: "#94a3b8", fontSize: "0.8rem", marginTop: "8px", margin: 0 }}>{t.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= PORTAL 2: LEARNING & PROGRESS ================= */}
        {activePortal === 2 && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
                <h3 style={{ margin: 0, color: "#a855f7" }}>Study Material Matrix</h3>
                {activeCourseId && (
                  <button onClick={() => logMilestoneProgress(activeCourseId)} style={{ background: "#10b981", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>
                    Mark Entire Track as Completed
                  </button>
                )}
              </div>
              
              {subtopics.length === 0 ? (
                <p style={{ color: "#94a3b8", fontStyle: "italic" }}>No textbook subtopics found for this course node path.</p>
              ) : (
                subtopics.map(s => (
                  <div key={s.id} style={{ background: "rgba(255,255,255,0.02)", padding: "16px", borderRadius: "12px", marginBottom: "12px", border: "1px solid rgba(255,255,255,0.04)" }}>
                    <h4 style={{ margin: "0 0 6px 0", color: "#06b6d4" }}>🔹 {s.title}</h4>
                    <p style={{ margin: 0, color: "#cbd5e1", fontSize: "0.9rem", lineHeight: "1.6" }}>{s.content}</p>
                  </div>
                ))
              )}
            </div>

            {/* Document Download Elements Row */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "20px" }}>
              <h4 style={{ color: "#a855f7", margin: "0 0 12px 0" }}>📁 Mounted Reference Document Infrastructure</h4>
              {modules.length === 0 ? (
                <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>No structural files uploaded here yet.</p>
              ) : (
                <div style={{ display: "grid", gap: "10px" }}>
                  {modules.map(m => (
                    <div key={m.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "rgba(0,0,0,0.2)", padding: "12px 16px", borderRadius: "8px" }}>
                      <span style={{ fontSize: "0.85rem" }}>File Name: <b>{m.fileName}</b></span>
                      <a href={m.downloadUrl} style={{ background: "rgba(255,255,255,0.05)", color: "#fff", padding: "6px 12px", borderRadius: "6px", textDecoration: "none", fontSize: "0.8rem" }}>Download Asset</a>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Dynamic Status Display Box */}
            <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: "20px" }}>
              <h4 style={{ color: "#10b981", margin: "0 0 6px 0" }}>📊 Real-time Database Log Records</h4>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "10px", marginTop: "12px" }}>
                {userProgressLogs.length === 0 ? (
                  <p style={{ color: "#94a3b8", fontSize: "0.85rem" }}>No milestones synced to your profile account history registry yet.</p>
                ) : (
                  userProgressLogs.map(p => (
                    <div key={p.id} style={{ background: "rgba(16,185,129,0.05)", borderLeft: "3px solid #10b981", padding: "12px", borderRadius: "6px" }}>
                      <div style={{ fontSize: "0.7rem", color: "#64748b" }}>LOG ID #{p.id}</div>
                      <div style={{ fontSize: "0.85rem", fontWeight: "600", marginTop: "4px" }}>Topic Ref Code: {p.topicId}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================= PORTAL 3: WRITING QUIZZES ================= */}
        {activePortal === 3 && (
          <div>
            <h3 style={{ margin: "0 0 14px 0", color: "#f43f5e" }}>Assigned Evaluation Module</h3>
            {quiz.length === 0 ? (
              <p style={{ color: "#94a3b8", fontStyle: "italic" }}>No administrator quizzes are configured for the chosen course layout track entry.</p>
            ) : (
              <div style={{ maxWidth: "700px", display: "flex", flexDirection: "column", gap: "20px" }}>
                {quiz.map((q, idx) => (
                  <div key={q.id} style={{ background: "rgba(0,0,0,0.2)", padding: "20px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.03)" }}>
                    <p style={{ fontWeight: "700", marginBottom: "12px" }}>{idx + 1}. {q.question}</p>
                    {["A", "B", "C", "D"].map(optKey => {
                      const optionString = q[`option${optKey}`];
                      const isChosen = answers[q.id] === optKey;
                      const isCorrect = q.correctOption && q.correctOption.trim() === optKey;

                      let selectionColor = "rgba(255,255,255,0.02)";
                      if (isChosen) selectionColor = "#0284c7";
                      if (quizChecked && isCorrect) selectionColor = "#16a34a";
                      if (quizChecked && isChosen && !isCorrect) selectionColor = "#dc2626";

                      return (
                        <div 
                          key={optKey}
                          onClick={() => !quizChecked && setAnswers({ ...answers, [q.id]: optKey })}
                          style={{ padding: "10px 14px", margin: "6px 0", background: selectionColor, borderRadius: "8px", cursor: quizChecked ? "not-allowed" : "pointer" }}
                        >
                          <b>{optKey}.</b> {optionString}
                        </div>
                      );
                    })}
                  </div>
                ))}

                {!quizChecked ? (
                  <button onClick={() => setQuizChecked(true)} style={{ background: "linear-gradient(135deg, #f43f5e, #e11d48)", color: "#fff", border: "none", padding: "14px", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>
                    Submit Quiz Answers Sheet
                  </button>
                ) : (
                  <button onClick={() => setQuizChecked(false)} style={{ background: "rgba(255,255,255,0.1)", color: "#fff", border: "none", padding: "14px", borderRadius: "8px", fontWeight: "700", cursor: "pointer" }}>
                    Reset Quiz Layout Grid
                  </button>
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
}