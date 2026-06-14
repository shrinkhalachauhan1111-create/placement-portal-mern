const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  company: String,
  role: String,
  salary: String,
  location: String,
  skills: String,
});

module.exports = mongoose.model("Job", jobSchema);