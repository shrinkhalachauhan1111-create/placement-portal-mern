const express = require("express");
const cors = require("cors");
require("./db");

const User = require("./models/User");
const Job = require("./models/Job");
const Application = require("./models/Application");

const app = express();

app.use(cors());
app.use(express.json());

// TEST
app.get("/test", (req, res) => {
  res.send("Backend is working");
});

// REGISTER
app.post("/register", async (req, res) => {
  try {
    const { name, email, password, course, skills } = req.body;

    const user = new User({
      name,
      email,
      password,
      course,
      skills,
    });

    await user.save();

    res.status(200).json({ message: "Registration Successful" });
  } catch (error) {
    console.log("Register Error:", error);
    res.status(500).json({ message: "Registration Failed" });
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    if (user.password !== password) {
      return res.status(400).json({ message: "Invalid password" });
    }

    res.status(200).json({
      message: "Login Successful",
      user,
    });
  } catch (error) {
    console.log("Login Error:", error);
    res.status(500).json({ message: "Login Failed" });
  }
});

// ADD JOB
app.post("/add-job", async (req, res) => {
  try {
    const { company, role, salary, location, skills } = req.body;

    const job = new Job({
      company,
      role,
      salary,
      location,
      skills,
    });

    await job.save();

    res.status(200).json({ message: "Job Added Successfully" });
  } catch (error) {
    console.log("Add Job Error:", error);
    res.status(500).json({ message: "Job Failed" });
  }
});

// GET ALL JOBS
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await Job.find();
    res.status(200).json(jobs);
  } catch (error) {
    console.log("Fetch Jobs Error:", error);
    res.status(500).json({ message: "Error fetching jobs" });
  }
});

// APPLY JOB
app.post("/apply-job", async (req, res) => {
  try {
    const { studentName, studentEmail, company, role } = req.body;

    const application = new Application({
      studentName,
      studentEmail,
      company,
      role,
    });

    await application.save();

    res.status(200).json({ message: "Applied Successfully" });
  } catch (error) {
    console.log("Apply Error:", error);
    res.status(500).json({ message: "Application Failed" });
  }
});

// MY APPLICATIONS
app.get("/my-applications/:email", async (req, res) => {
  try {
    const applications = await Application.find({
      studentEmail: req.params.email,
    });

    res.status(200).json(applications);
  } catch (error) {
    console.log("My Applications Error:", error);
    res.status(500).json({ message: "Error fetching applications" });
  }
});

// ADMIN VIEW ALL APPLICATIONS
app.get("/applications", async (req, res) => {
  try {
    const applications = await Application.find();
    res.status(200).json(applications);
  } catch (error) {
    console.log("Applications Error:", error);
    res.status(500).json({ message: "Error fetching applications" });
  }
});
app.put("/update-status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    await Application.findByIdAndUpdate(req.params.id, {
      status: status,
    });

    res.status(200).json({
      message: "Status Updated Successfully",
    });
  } catch (error) {
    console.log("Status Update Error:", error);
    res.status(500).json({
      message: "Status Update Failed",
    });
  }
});
app.put("/update-status/:id", async (req, res) => {
  try {
    const { status } = req.body;

    await Application.findByIdAndUpdate(req.params.id, {
      status: status,
    });

    res.status(200).json({
      message: "Status Updated Successfully",
    });
  } catch (error) {
    console.log("Status Update Error:", error);
    res.status(500).json({
      message: "Status Update Failed",
    });
  }
});
app.put("/update-status/:id", async (req, res) => {
  try {
    console.log("Update ID:", req.params.id);
    console.log("New Status:", req.body.status);

    const { status } = req.body;

    await Application.findByIdAndUpdate(req.params.id, {
      status: status,
    });

    res.status(200).json({
      message: "Status Updated Successfully",
    });
  } catch (error) {
    console.log("Status Update Error:", error);
    res.status(500).json({
      message: "Status Update Failed",
    });
  }
});
// DELETE JOB
app.get("/delete-job/:id", (req, res) => {
  res.send("Delete route exists");
});

app.delete("/delete-job/:id", async (req, res) => {
  try {
    console.log("Delete ID:", req.params.id);

    const deletedJob = await Job.findByIdAndDelete(req.params.id);

    if (!deletedJob) {
      return res.status(404).json({
        message: "Job not found",
      });
    }

    res.status(200).json({
      message: "Job Deleted Successfully",
    });
  } catch (error) {
    console.log("Delete Error:", error);
    res.status(500).json({
      message: "Job Delete Failed",
    });
  }
});
app.get("/dashboard-counts", async (req, res) => {
  try {
    const totalJobs = await Job.countDocuments();
    const totalApplications = await Application.countDocuments();
    const totalStudents = await User.countDocuments();

    res.status(200).json({
      totalJobs,
      totalApplications,
      totalStudents,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching counts",
    });
  }
});
// UPDATE JOB
app.put("/update-job/:id", async (req, res) => {
  try {
    const { company, role, salary, location, skills } = req.body;

    await Job.findByIdAndUpdate(req.params.id, {
      company,
      role,
      salary,
      location,
      skills,
    });

    res.status(200).json({
      message: "Job Updated Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Job Update Failed",
    });
  }
});

app.listen(5000, () => {
  console.log("Server is running on port 5000");
});