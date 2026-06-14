import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./StudentDashboard.css";

function StudentDashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");

    if (!isLoggedIn) {
      navigate("/login");
    }
  }, [navigate]);

  function handleLogout() {
  localStorage.clear();
  window.location.href = "/login";
}
  return (
    <div className="dashboard-container">
      <h1>Student Dashboard</h1>

      <div className="dashboard-buttons">
        <button onClick={() => navigate("/student-profile")}>
          View Profile
        </button>

        <button onClick={() => navigate("/available-jobs")}>
          Available Jobs
        </button>

        <button onClick={() => navigate("/my-applications")}>
          My Applications
        </button>

        <button onClick={() => navigate("/application-status")}>
          Application Status
        </button>

        <button onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default StudentDashboard;