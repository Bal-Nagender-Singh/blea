const Vote = require("../models/vote");
const Corporate = require("../models/corporatenomination");
const Influencer = require("../models/influencernomination");

exports.vote = async (req, res) => {
  const { nomineeId, category, type } = req.body;
  const activeCategory = category || type;

  if (!activeCategory) {
    return res.status(400).json("Category is required");
  }

  try {
    // Check if user already voted
    const existingVote = await Vote.findOne({ userId: req.user.id });

    if (existingVote) {
      // If voting for the same person, do nothing or just return success
      if (existingVote.nomineeId.toString() === nomineeId) {
        return res.json("Already voted for this nominee");
      }

      // Decrement old nominee votes
      if (existingVote.category === "corporate") {
        await Corporate.findByIdAndUpdate(existingVote.nomineeId, { $inc: { votes: -1 } });
      } else {
        await Influencer.findByIdAndUpdate(existingVote.nomineeId, { $inc: { votes: -1 } });
      }

      // Update vote record
      existingVote.nomineeId = nomineeId;
      existingVote.category = activeCategory;
      await existingVote.save();
    } else {
      // Create new vote
      await Vote.create({
        userId: req.user.id,
        nomineeId,
        category: activeCategory
      });
    }

    // Increment new nominee votes
    if (activeCategory === "corporate") {
      await Corporate.findByIdAndUpdate(nomineeId, { $inc: { votes: 1 } });
    } else {
      await Influencer.findByIdAndUpdate(nomineeId, { $inc: { votes: 1 } });
    }

    res.json("Vote updated successfully");
  } catch (err) {
    console.error(err);
    res.status(500).json("Error processing vote");
  }
};

exports.removeVote = async (req, res) => {
  try {
    const existingVote = await Vote.findOne({ userId: req.user.id });
    if (!existingVote) return res.status(404).json("No vote found");

    // Decrement nominee votes
    if (existingVote.category === "corporate") {
      await Corporate.findByIdAndUpdate(existingVote.nomineeId, { $inc: { votes: -1 } });
    } else {
      await Influencer.findByIdAndUpdate(existingVote.nomineeId, { $inc: { votes: -1 } });
    }

    await Vote.deleteOne({ _id: existingVote._id });
    res.json("Vote removed successfully");
  } catch (err) {
    res.status(500).json("Error removing vote");
  }
};

exports.getMyVote = async (req, res) => {
  try {
    const vote = await Vote.findOne({ userId: req.user.id });
    if (!vote) return res.json(null);
    
    let nominee;
    if (vote.category === 'corporate') {
      nominee = await Corporate.findById(vote.nomineeId);
    } else {
      nominee = await Influencer.findById(vote.nomineeId);
    }
    
    res.json({ ...nominee.toObject(), category: vote.category });
  } catch (err) {
    res.status(500).json("Error fetching vote");
  }
};