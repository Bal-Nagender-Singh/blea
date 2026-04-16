const Corporate = require("../models/corporatenomination");
const Influencer = require("../models/influencernomination");

exports.approve = async (req, res) => {
  const { type } = req.query; // corporate / influencer

  const Model = type === "corporate" ? Corporate : Influencer;

  const data = await Model.findByIdAndUpdate(
    req.params.id,
    { approved: true },
    { new: true }
  );

  res.json(data);
};

exports.reject = async (req, res) => {
  const { type } = req.query;

  const Model = type === "corporate" ? Corporate : Influencer;

  await Model.findByIdAndDelete(req.params.id);

  res.json("Deleted");
};