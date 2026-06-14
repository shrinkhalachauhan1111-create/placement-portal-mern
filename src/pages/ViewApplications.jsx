import { useEffect, useState } from "react";
import axios from "axios";

function ViewApplications() {
  const [applications, setApplications] = useState([]);

  function fetchApplications() {
    axios
      .get("http://localhost:5000/applications")
      .then((response) => {
        setApplications(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }

  useEffect(() => {
    fetchApplications();
  }, []);

  async function updateStatus(id, status) {
    try {
      const response = await axios.put(
        `http://localhost:5000/update-status/${id}`,
        { status }
      );

      alert(response.data.message);
      fetchApplications();
    } catch (error) {
      console.log(error);
      alert("Status update failed");
    }
  }

  return (
    <div className="jobs-page">
      <h1>All Applications</h1>

      {applications.length === 0 ? (
        <p>No Applications Found</p>
      ) : (
        applications.map((app) => (
          <div
            key={app._id}
            style={{
              border: "1px solid gray",
              padding: "20px",
              margin: "20px",
              textAlign: "center",
            }}
          >
            <h3>{app.studentName}</h3>

            <p>
              <strong>Email:</strong> {app.studentEmail}
            </p>

            <p>
              <strong>Company:</strong> {app.company}
            </p>

            <p>
              <strong>Role:</strong> {app.role}
            </p>

            <p>
              <strong>Current Status:</strong> {app.status}
            </p>

            <select
              value={app.status}
              onChange={(event) =>
                updateStatus(app._id, event.target.value)
              }
            >
              <option value="Pending">Pending</option>
              <option value="Selected">Selected</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        ))
      )}
    </div>
  );
}

export default ViewApplications;