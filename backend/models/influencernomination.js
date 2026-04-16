const mongoose = require("mongoose");

const schema = new mongoose.Schema({
  name: String,
  platform: String,
  followers: Number,
  description: String,
  createdBy: mongoose.Schema.Types.ObjectId,
  approved: { type: Boolean, default: false },
  votes: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("InfluencerNomination", schema);