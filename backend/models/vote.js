const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, unique: true },
  nomineeId: mongoose.Schema.Types.ObjectId,
  category: String
});

module.exports = mongoose.model("Vote", voteSchema);