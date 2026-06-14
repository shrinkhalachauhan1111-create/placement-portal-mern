import { useState } from "react";
import axios from "axios";
import "./Register.css";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [course, setCourse] = useState("");
  const [skills, setSkills] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const studentData = {
      name,
      email,
      password,
      course,
      skills,
    };

    try {
      const response = await axios.post(
        "http://localhost:5000/register",
        studentData
      );

      alert(response.data.message);

      window.location.href = "/login";
    } catch (error) {
      alert("Registration failed");
      console.log(error);
    }
  }

  return (
    <div className="register-container">
      <h2>Student Registration</h2>

      <form className="register-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter course"
          value={course}
          onChange={(event) => setCourse(event.target.value)}
        />

        <input
          type="text"
          placeholder="Enter skills"
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
        />

        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;