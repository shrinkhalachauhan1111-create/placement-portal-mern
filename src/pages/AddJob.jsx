import { useState } from "react";
import axios from "axios";
import "./Register.css";

function AddJob() {
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [skills, setSkills] = useState("");

  async function handleAddJob(event) {
    event.preventDefault();

    const job = {
      company,
      role,
      salary,
      location,
      skills,
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/add-job",
        job
      );

      alert(response.data.message);

      setCompany("");
      setRole("");
      setSalary("");
      setLocation("");
      setSkills("");
    } catch (error) {
      console.log("Full Error:", error);
      console.log("Response:", error.response);

      alert(error.response?.data?.message || "Job not added");
    }
  }

  return (
    <div className="register-container">
      <h2>Add Job</h2>

      <form className="register-form" onSubmit={handleAddJob}>
        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Job Role"
          value={role}
          onChange={(event) => setRole(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Salary / Package"
          value={salary}
          onChange={(event) => setSalary(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Required Skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          required
        />

        <button type="submit">Add Job</button>
      </form>
    </div>
  );
}

export default AddJob;