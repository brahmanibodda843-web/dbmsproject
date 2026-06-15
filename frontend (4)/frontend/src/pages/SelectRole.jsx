import { useNavigate } from "react-router-dom";

export default function SelectRole() {
  const navigate = useNavigate();

  const selectRole = (role) => {
    localStorage.setItem("careerRole", role);
    navigate("/topics");
  };

  return (
    <div className="container">
      <h2>Select Career Role</h2>

      <button onClick={() => selectRole("Full Stack Developer")}>
        Full Stack Developer
      </button>

      <button onClick={() => selectRole("Java Developer")}>
        Java Developer
      </button>

      <button onClick={() => selectRole("Python Developer")}>
        Python Developer
      </button>
    </div>
  );
}