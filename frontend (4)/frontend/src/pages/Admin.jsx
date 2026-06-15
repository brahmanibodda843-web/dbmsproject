import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // Added for routing out on logout
import { backendAPI } from "../services/api";

export default function Admin() {
  const navigate = useNavigate(); // Navigation hook instantiation
  const [activeTab, setActiveTab] = useState("users");
  
  const [topics, setTopics] = useState([]);
  const [allProgress, setAllProgress] = useState([]);
  const [users, setUsers] = useState([]);
  const [selectedTopicId, setSelectedTopicId] = useState("");

  const [subtopics, setSubtopics] = useState([]);
  const [quizzes, setQuizzes] = useState([]);
  const [modules, setModules] = useState([]);

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [subContent, setSubContent] = useState("");
  const [uploadedFileName, setUploadedFileName] = useState("");

  const [question, setQuestion] = useState("");
  const [optA, setOptA] = useState("");
  const [optB, setOptB] = useState("");
  const [optC, setOptC] = useState("");
  const [optD, setOptD] = useState("");
  const [correct, setCorrect] = useState("A");

  useEffect(() => {
    loadInitialMetrics();
  }, []);

  useEffect(() => {
    if (selectedTopicId) {
      syncContextData(selectedTopicId);
    }
  }, [selectedTopicId]);

  const loadInitialMetrics = async () => {
    try {
      const topicRes = await backendAPI.get("/topics");
      const fetchedTopics = topicRes.data || [];
      setTopics(fetchedTopics);
      if (fetchedTopics.length > 0 && !selectedTopicId) {
        setSelectedTopicId(fetchedTopics[0].id.toString());
      }
      const progressRes = await backendAPI.get("/progress");
      setAllProgress(progressRes.data || []);
      const userRes = await backendAPI.get("/users");
      setUsers(userRes.data || []);
    } catch (err) {
      console.error("Dashboard error", err);
    }
  };

  const syncContextData = async (id) => {
    try {
      const subRes = await backendAPI.get(`/topics/${id}/subtopics`);
      setSubtopics(subRes.data || []);
      const quizRes = await backendAPI.get(`/topics/${id}/quiz`);
      setQuizzes(quizRes.data || []);
      const modRes = await backendAPI.get(`/topics/${id}/modules`);
      setModules(modRes.data || []);
    } catch (err) {
      console.error("Sync fault", err);
    }
  };

  const handleCreateTopic = async () => {
    if (!title) return alert("Course title required!");
    await backendAPI.post("/topics", { title, description: desc });
    setTitle(""); setDesc("");
    alert("New Track deployed successfully!");
    loadInitialMetrics();
  };

  const handleAddSubtopic = async () => {
    const currentTopicId = selectedTopicId || (topics[0]?.id);
    if (!currentTopicId) return alert("Select a course first!");
    
    try {
      await backendAPI.post("/topics/subtopics", {
        topicId: parseInt(currentTopicId, 10),
        title: subTitle,
        content: subContent
      });
      setSubTitle(""); setSubContent("");
      alert("Subtopic documentation published!");
      syncContextData(currentTopicId);
    } catch (err) {
      alert("Failed to save subtopic module.");
    }
  };

  const handleLocalFileSelection = (e) => {
    const file = e.target.files[0];
    if (file) setUploadedFileName(file.name);
  };

  const handlePublishFileModule = async () => {
    const currentTopicId = selectedTopicId || (topics[0]?.id);
    if (!currentTopicId || !uploadedFileName) return alert("Select a local file asset first!");

    try {
      await backendAPI.post("/topics/modules", {
        topicId: parseInt(currentTopicId, 10),
        fileName: uploadedFileName,
        fileType: "Mounted Static Document Asset",
        downloadUrl: "#/simulated-cloud/" + encodeURIComponent(uploadedFileName)
      });
      setUploadedFileName("");
      alert("File uploaded and saved successfully!");
      syncContextData(currentTopicId);
    } catch (err) {
      alert("Failed to execute file upload registration.");
    }
  };

  const handleAddQuiz = async () => {
    const currentTopicId = selectedTopicId || (topics[0]?.id);
    if (!currentTopicId || !question) return alert("Complete all quiz inputs!");

    try {
      await backendAPI.post("/topics/quiz", {
        topicId: parseInt(currentTopicId, 10),
        question: question,
        optionA: optA,
        optionB: optB,
        optionC: optC,
        optionD: optD,
        correctOption: correct
      });
      setQuestion(""); setOptA(""); setOptB(""); setOptC(""); setOptD("");
      alert("Quiz question uploaded and saved successfully!");
      syncContextData(currentTopicId);
    } catch (err) {
      alert("Quiz submission failed: Check your database mappings.");
    }
  };

  // Logout routine function
  const handleAdminLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="container">
      
      {/* ================= ADDED LOGOUT UPPER DECK HEADER ================= */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        background: "rgba(168, 85, 247, 0.05)", 
        padding: "16px 24px", 
        borderRadius: "16px", 
        border: "1px solid rgba(168, 85, 247, 0.2)",
        marginBottom: "24px"
      }}>
        <div>
          <h2 style={{ margin: 0, color: "#a855f7", fontSize: "1.4rem" }}>🛡️ Admin Management Terminal</h2>
          <p style={{ margin: "2px 0 0 0", color: "#94a3b8", fontSize: "0.8rem" }}>Control platform paths, sync user progress metrics, and generate quiz nodes.</p>
        </div>
        <button 
          onClick={handleAdminLogout}
          style={{ 
            background: "rgba(239, 68, 68, 0.15)", 
            color: "#f87171", 
            border: "1px solid #ef4444", 
            padding: "8px 16px", 
            borderRadius: "10px", 
            fontWeight: "700", 
            cursor: "pointer",
            fontSize: "0.85rem"
          }}
        >
          Disconnect Terminal
        </button>
      </div>

      {/* ADMIN TAB BAR */}
      <div className="admin-tab-bar">
        <div className={`tab-btn ${activeTab === "users" ? "active" : ""}`} onClick={() => setActiveTab("users")}>👥 Users Ledger</div>
        <div className={`tab-btn ${activeTab === "add-course" ? "active" : ""}`} onClick={() => setActiveTab("add-course")}>➕ Build Courses</div>
        <div className={`tab-btn ${activeTab === "manage-modules" ? "active" : ""}`} onClick={() => setActiveTab("manage-modules")}>🛠️ Manage Subtopics</div>
        <div className={`tab-btn ${activeTab === "upload-files" ? "active" : ""}`} onClick={() => setActiveTab("upload-files")}>📁 File Infrastructure</div>
        <div className={`tab-btn ${activeTab === "quizzes" ? "active" : ""}`} onClick={() => setActiveTab("quizzes")}>🧠 Quiz Matrix</div>
      </div>

      {activeTab !== "users" && activeTab !== "add-course" && (
        <div className="card" style={{ marginBottom: "30px" }}>
          <label style={{ fontSize: "1rem", color: "#06b6d4", fontWeight: "800" }}>🎯 Target Operating Course Track: </label>
          <select value={selectedTopicId} onChange={e => setSelectedTopicId(e.target.value)} style={{ marginTop: "12px", maxWidth: "500px" }}>
            {topics.map(t => <option key={t.id} value={t.id}>{t.title}</option>)}
          </select>
        </div>
      )}

      {activeTab === "users" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "30px" }}>
            <div className="card" style={{ textAlign: "center" }}>
              <h1 style={{ fontSize: "3.5rem", margin: 0, color: "#06b6d4" }}>{users.length}</h1>
              <p style={{ color: "#94a3b8", margin: "5px 0 0 0", fontWeight: "700" }}>Total Platform Enrolled Users</p>
            </div>
            <div className="card" style={{ textAlign: "center" }}>
              <h1 style={{ fontSize: "3.5rem", margin: 0, color: "#10b981" }}>{allProgress.length}</h1>
              <p style={{ color: "#94a3b8", margin: "5px 0 0 0", fontWeight: "700" }}>Aggregated Course Progress Submissions</p>
            </div>
          </div>

          <div className="card">
            <h2>User Activity Progress Tracker Logs</h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Log Row Identifier</th>
                  <th>Student Name</th>
                  <th>Course Track Title</th>
                  <th>Status Milestone Status</th>
                </tr>
              </thead>
              <tbody>
                {allProgress.map(p => (
                  <tr key={p.id}>
                    <td>🆔 Record Entry #{p.id}</td>
                    <td style={{ color: "#38bdf8", fontWeight: "600" }}>👤 {p.username || `User ID: ${p.userId}`}</td>
                    <td style={{ fontWeight: "600" }}>📚 {p.courseTitle || `Topic ID: ${p.topicId}`}</td>
                    <td><span className="badge badge-success">{p.status || "Completed"}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === "add-course" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "30px" }}>
          <div className="card">
            <h2>Publish New Course Structure</h2>
            <input placeholder="Course Track Header" value={title} onChange={e => setTitle(e.target.value)} />
            <input placeholder="Short curriculum summaries mapping" value={desc} onChange={e => setDesc(e.target.value)} />
            <button onClick={handleCreateTopic} style={{ width: "100%", marginTop: "12px" }}>Deploy Path</button>
          </div>
          <div className="card">
            <h3>Active Available System Paths ({topics.length})</h3>
            <div style={{ display: "grid", gap: "12px", maxHeight: "350px", overflowY: "auto" }}>
              {topics.map(t => (
                <div key={t.id} style={{ display: "flex", justifyContent: "space-between", background: "rgba(0,0,0,0.25)", padding: "16px 24px", borderRadius: "14px" }}>
                  <span style={{ fontWeight: "600" }}>{t.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeTab === "manage-modules" && (
        <div className="card">
          <h2>Append Dynamic Chapter Documentation</h2>
          <input placeholder="Subtopic Module Name" value={subTitle} onChange={e => setSubTitle(e.target.value)} />
          <textarea placeholder="Write documentation content here..." value={subContent} onChange={e => setSubContent(e.target.value)} style={{ width: "100%", height: "200px", background: "rgba(7,10,18,0.6)", color: "#fff", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "12px", padding: "16px", boxSizing: "border-box" }} />
          <button onClick={handleAddSubtopic} style={{ marginTop: "16px" }}>Publish Subtopic Details</button>
        </div>
      )}

      {activeTab === "upload-files" && (
        <div className="card">
          <h2>Course Document File Management Engine</h2>
          <div style={{ border: "2px dashed rgba(255,255,255,0.1)", borderRadius: "16px", padding: "45px 20px", textAlign: "center", margin: "25px 0", background: "rgba(7,10,18,0.3)" }}>
            <input type="file" id="terminal-file-uploader" onChange={handleLocalFileSelection} style={{ display: "none" }} />
            <label htmlFor="terminal-file-uploader" className="btn-secondary" style={{ padding: "14px 28px", cursor: "pointer", borderRadius: "10px", display: "inline-block", fontWeight: "700" }}>Browse System Storage</label>
            {uploadedFileName && <div style={{ marginTop: "20px", color: "#a855f7", fontWeight: "700" }}>Selected File: {uploadedFileName}</div>}
          </div>
          <button onClick={handlePublishFileModule} style={{ width: "100%" }}>Mount Resource Attachment</button>
        </div>
      )}

      {activeTab === "quizzes" && (
        <div className="card">
          <h2>Add Interactive Quiz Nodes</h2>
          <input placeholder="Question Text Stem" value={question} onChange={e => setQuestion(e.target.value)} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px" }}>
            <input placeholder="Option A Value" value={optA} onChange={e => setOptA(e.target.value)} />
            <input placeholder="Option B Value" value={optB} onChange={e => setOptB(e.target.value)} />
            <input placeholder="Option C Value" value={optC} onChange={e => setOptC(e.target.value)} />
            <input placeholder="Option D Value" value={optD} onChange={e => setOptD(e.target.value)} />
          </div>
          <div style={{ marginTop: "18px" }}>
            <label style={{ fontWeight: "600" }}>Correct Evaluation Key Assignment: </label>
            <select value={correct} onChange={e => setCorrect(e.target.value)} style={{ width: "130px", display: "inline-block", marginLeft: "10px" }}>
              <option value="A">Choice A</option>
              <option value="B">Choice B</option>
              <option value="C">Choice C</option>
              <option value="D">Choice D</option>
            </select>
          </div>
          <button onClick={handleAddQuiz} style={{ width: "100%", marginTop: "30px", background: "linear-gradient(135deg, #f43f5e, #e11d48)" }}>Publish Quiz Element Structure</button>
        </div>
      )}
    </div>
  );
}