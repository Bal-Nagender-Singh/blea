const Influencer = require("../models/influencernomination");

exports.apply = async (req, res) => {
  const data = await Influencer.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.json(data);
};

exports.getApproved = async (req, res) => {
  const data = await Influencer.find({ approved: true });
  res.json(data);
};