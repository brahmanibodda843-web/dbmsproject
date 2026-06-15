import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function UserDetails() {
  const [details, setDetails] = useState({});
  const navigate = useNavigate();

  const next = () => {
    localStorage.setItem("details", JSON.stringify(details));
    navigate("/role");
  };

  return (
    <div>
      <h2>User Details</h2>

      <input
        placeholder="Education"
        onChange={(e) =>
          setDetails({ ...details, education: e.target.value })
        }
      />

      <input
        placeholder="Skills"
        onChange={(e) =>
          setDetails({ ...details, skills: e.target.value })
        }
      />

      <input
        placeholder="Experience Level"
        onChange={(e) =>
          setDetails({ ...details, experience: e.target.value })
        }
      />

      <button onClick={next}>Next</button>
    </div>
  );
}