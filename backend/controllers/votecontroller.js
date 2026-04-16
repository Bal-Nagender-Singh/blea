const Vote = require("../models/vote");
const Corporate = require("../models/corporatenomination");
const Influencer = require("../models/influencernomination");

exports.vote = async (req, res) => {
  const { nomineeId, category } = req.body;

  try {
    await Vote.create({
      userId: req.user.id,
      nomineeId,
      category
    });

    if (category === "corporate") {
      await Corporate.findByIdAndUpdate(nomineeId, { $inc: { votes: 1 } });
    } else {
      await Influencer.findByIdAndUpdate(nomineeId, { $inc: { votes: 1 } });
    }

    res.json("Vote successful");
  } catch {
    res.status(400).json("Already voted");
  }
};