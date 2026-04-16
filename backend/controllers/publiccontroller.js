const Corporate = require("../models/corporatenomination");
const Influencer = require("../models/influencernomination");

// ✅ Get all approved nominees
exports.getNominees = async (req, res) => {
  try {
    const corporate = await Corporate.find({ approved: true });
    const influencer = await Influencer.find({ approved: true });

    res.json({ corporate, influencer });
  } catch (err) {
    res.status(500).json("Error fetching nominees");
  }
};

// ✅ Leaderboard (sorted by votes)
exports.getLeaderboard = async (req, res) => {
  try {
    const { type } = req.query; // optional filter

    if (type === "corporate") {
      const data = await Corporate.find({ approved: true }).sort({ votes: -1 });
      return res.json(data);
    }

    if (type === "influencer") {
      const data = await Influencer.find({ approved: true }).sort({ votes: -1 });
      return res.json(data);
    }

    // default → both
    const corporate = await Corporate.find({ approved: true }).sort({ votes: -1 });
    const influencer = await Influencer.find({ approved: true }).sort({ votes: -1 });

    res.json({ corporate, influencer });
  } catch (err) {
    res.status(500).json("Error fetching leaderboard");
  }
};