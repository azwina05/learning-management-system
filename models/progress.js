const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true
  },

  courseId: {
    type: String,
    required: true
  },

  completed: {
    type: Boolean,
    default: false
  }
});

module.exports = mongoose.model("Progress", progressSchema);