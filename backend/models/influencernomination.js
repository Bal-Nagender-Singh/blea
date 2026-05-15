const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  age: Number,
  gender: String,
  company: String,
  designation: String,
  mobile: String,
  email: String,
  category: String,
  // Stage 2
  socialLinks: String,
  followers: Number,
  description: String,
  achievements: String,

  createdBy: mongoose.Schema.Types.ObjectId,
  currentStage: { type: Number, default: 1 },
  approved: { type: Boolean, default: false },
  votes: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.models.InfluencerNomination || mongoose.model("InfluencerNomination", schema);