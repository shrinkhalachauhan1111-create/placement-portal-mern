import { useEffect, useState } from "react";
import "./AvailableJobs.css";

function AvailableJobs() {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((error) => console.log(error));
  }, []);

  async function handleApply(job) {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
      alert("Please login first");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/apply-job", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          studentName: user.name,
          studentEmail: user.email,
          company: job.company,
          role: job.role,
        }),
      });

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.log(error);
      alert("Application Failed");
    }
  }

  const filteredJobs = jobs.filter((job) =>
    `${job.company} ${job.role} ${job.location} ${job.skills}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="jobs-page">
      <h1>Available Jobs</h1>

      <input
        type="text"
        placeholder="Search by company, role, location or skills"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        style={{
          padding: "12px",
          width: "70%",
          marginBottom: "25px",
          borderRadius: "8px",
          border: "1px solid gray",
        }}
      />

      <div className="jobs-container">
        {filteredJobs.length === 0 ? (
          <p>No Jobs Found</p>
        ) : (
          filteredJobs.map((job) => (
            <div className="job-card" key={job._id}>
              <h2>{job.company}</h2>
              <p><strong>Role:</strong> {job.role}</p>
              <p><strong>Salary:</strong> {job.salary}</p>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Skills:</strong> {job.skills}</p>

              <button onClick={() => handleApply(job)}>
                Apply Now
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default AvailableJobs;