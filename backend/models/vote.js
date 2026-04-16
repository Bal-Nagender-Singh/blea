const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  nomineeId: mongoose.Schema.Types.ObjectId,
  category: String
});

voteSchema.index({ userId: 1, nomineeId: 1 }, { unique: true });

module.exports = mongoose.model("Vote", voteSchema);