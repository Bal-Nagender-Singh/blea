const Corporate = require("../models/corporatenomination");
const sendEmail = require("../utils/email");

exports.apply = async (req, res) => {
  try {
    const { stage } = req.body;
    let data;

    if (stage === 1) {
      // Stage 1: Create or update initial info
      data = await Corporate.findOneAndUpdate(
        { createdBy: req.user.id },
        { ...req.body, currentStage: 1 },
        { upsert: true, returnDocument: 'after' }
      );

      // Send Stage 1 Email
      await sendEmail({
        email: data.email || req.user.email,
        subject: "Stage 1 Nomination Completed",
        message: `Hello ${data.name},\n\nYour Stage 1 nomination details have been successfully submitted. 
        Please complete Stage 2 to finish your application.\n\nYou can complete Stage 2 here: ${process.env.FRONTEND_URL || 'http://localhost:5173'}/dashboard?stage=2`
      });
    } else if (stage === 2) {
      // Stage 2: Complete the nomination
      data = await Corporate.findOneAndUpdate(
        { createdBy: req.user.id },
        { ...req.body, currentStage: 2 },
        { returnDocument: 'after' }
      );

      // Send Stage 2 Email
      await sendEmail({
        email: data.email || req.user.email,
        subject: "Nomination Details Submitted",
        message: `Hello ${data.name},\n\nAll your details for the Corporate Leadership Award have been filled. 
        Your application is now pending admin review. Please wait for approval.`
      });
    } else {
      // Default apply (backward compatibility)
      data = await Corporate.create({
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
  const data = await Corporate.find({ approved: true });
  res.json(data);
};