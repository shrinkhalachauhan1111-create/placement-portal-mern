const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  studentName: String,
  studentEmail: String,
  company: String,
  role: String,
  status: {
    type: String,
    default: "Pending",
  },
});

module.exports = mongoose.model(
  "Application",
  applicationSchema
);