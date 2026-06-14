import { useEffect, useState } from "react";
import "./AvailableJobs.css";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [editId, setEditId] = useState(null);

  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");

  function fetchJobs() {
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((error) => console.log(error));
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  function startEdit(job) {
    setEditId(job._id);
    setCompany(job.company);
    setRole(job.role);
    setSalary(job.salary);
    setLocation(job.location);
    setSkills(job.skills);
  }

  async function updateJob(event) {
    event.preventDefault();

    const updatedJob = {
      company,
      role,
      salary,
      location,
      skills,
    };

    const response = await fetch(
      `http://localhost:5000/update-job/${editId}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedJob),
      }
    );

    const data = await response.json();
    alert(data.message);

    setEditId(null);
    setCompany("");
    setRole("");
    setSalary("");
    setLocation("");
    setSkills("");

    fetchJobs();
  }

  async function deleteJob(id) {
    const response = await fetch(
      `http://localhost:5000/delete-job/${id}`,
      {
        method: "DELETE",
      }
    );

    const text = await response.text();
    alert(text);

    fetchJobs();
  }

  return (
    <div className="jobs-page">
      <h1>Manage Jobs</h1>

      {editId && (
        <form className="register-form" onSubmit={updateJob}>
          <h2>Edit Job</h2>

          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company"
          />

          <input
            type="text"
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="Role"
          />

          <input
            type="text"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="Salary"
          />

          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
          />

          <input
            type="text"
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="Skills"
          />

          <button type="submit">Update Job</button>
        </form>
      )}

      <div className="jobs-container">
        {jobs.length === 0 ? (
          <p>No jobs available</p>
        ) : (
          jobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h2>{job.company}</h2>
              <p><strong>Role:</strong> {job.role}</p>
              <p><strong>Salary:</strong> {job.salary}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Skills:</strong> {job.skills}</p>

              <button onClick={() => startEdit(job)}>
                Edit
              </button>

              <button onClick={() => deleteJob(job._id)}>
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default ManageJobs;