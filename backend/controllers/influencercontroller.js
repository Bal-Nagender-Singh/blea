const Influencer = require("../models/influencernomination");
const sendEmail = require("../utils/email");

exports.apply = async (req, res) => {
  try {
    const { stage } = req.body;
    let data;

    if (stage === 1) {
      data = await Influencer.findOneAndUpdate(
        { createdBy: req.user.id },
        { ...req.body, currentStage: 1 },
        { upsert: true, returnDocument: 'after' }
      );

      await sendEmail({
        email: data.email || req.user.email,
        subject: "Stage 1 Nomination Completed",
        message: `Hello ${data.name},\n\nYour Stage 1 nomination details (Influencer track) have been successfully submitted. 
        Please complete Stage 2 to finish your application.\n\nYou can complete Stage 2 here: ${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard?stage=2`
      });
    } else if (stage === 2) {
      data = await Influencer.findOneAndUpdate(
        { createdBy: req.user.id },
        { ...req.body, currentStage: 2 },
        { returnDocument: 'after' }
      );

      await sendEmail({
        email: data.email || req.user.email,
        subject: "Nomination Details Submitted",
        message: `Hello ${data.name},\n\nAll your details for the Influencer Excellence Award have been filled. 
        Your application is now pending admin review. Please wait for approval.`
      });
    } else {
      data = await Influencer.create({
        ...req.body,
        createdBy: req.user.id
      });
    }

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json("Error processing nomination");
  }
};

exports.getApproved = async (req, res) => {
  const data = await Influencer.find({ approved: true });
  res.json(data);
};