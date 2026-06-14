import { useEffect, useState } from "react";
import "./AvailableJobs.css";

function ApplicationStatus() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    fetch(`http://localhost:5000/my-applications/${user.email}`)
      .then((res) => res.json())
      .then((data) => setApplications(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div className="jobs-page">
      <h1>Application Status</h1>

      <div className="jobs-container">
        {applications.length === 0 ? (
          <p>No applications found</p>
        ) : (
          applications.map((app) => (
            <div className="job-card" key={app._id}>
              <h2>{app.company}</h2>
              <p><strong>Role:</strong> {app.role}</p>
              <p><strong>Status:</strong> {app.status}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ApplicationStatus;