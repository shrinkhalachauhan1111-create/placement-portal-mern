import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [counts, setCounts] = useState({
    totalStudents: 0,
    totalJobs: 0,
    totalApplications: 0,
  });

  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/dashboard-counts")
      .then((res) => res.json())
      .then((data) => setCounts(data))
      .catch((error) => console.log(error));
  }, []);

  function handleLogout() {
    localStorage.clear();
    navigate("/login");
  }

  return (
    <div className="dashboard-container">
      <h1>Admin Dashboard</h1>

      <h3>Total Students: {counts.totalStudents}</h3>
      <h3>Total Jobs: {counts.totalJobs}</h3>
      <h3>Total Applications: {counts.totalApplications}</h3>

      <button onClick={() => navigate("/add-job")}>
        Add Job
      </button>

      <button onClick={() => navigate("/manage-jobs")}>
        Manage Jobs
      </button>

      <button onClick={() => navigate("/view-applications")}>
        View Applications
      </button>

      <button onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
}

export default AdminDashboard;