const Corporate = require("../models/corporatenomination");

exports.apply = async (req, res) => {
  const data = await Corporate.create({
    ...req.body,
    createdBy: req.user.id
  });

  res.json(data);
};

exports.getApproved = async (req, res) => {
  const data = await Corporate.find({ approved: true });
  res.json(data);
};