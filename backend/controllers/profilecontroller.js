const User = require("../models/user");

exports.uploadProfilePic = async (req, res) => {
  try {
    const { profilePic } = req.body;
    if (!profilePic) return res.status(400).json("No image provided");

    // Max 3MB base64
    if (profilePic.length > 3 * 1024 * 1024) {
      return res.status(400).json("Image too large (max 2MB)");
    }

    await User.findByIdAndUpdate(req.user.id, { profilePic });
    res.json({ message: "Profile picture saved" });
  } catch (err) {
    res.status(500).json("Error saving profile picture");
  }
};

exports.getProfilePic = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("profilePic");
    if (!user) return res.status(404).json("User not found");
    res.json({ profilePic: user.profilePic });
  } catch (err) {
    res.status(500).json("Error fetching profile picture");
  }
};

exports.downloadProfilePic = async (req, res) => {
  try {
    const user = await User.findById(req.params.userId).select("profilePic name");
    if (!user || !user.profilePic) return res.status(404).json("No image found");

    const matches = user.profilePic.match(/^data:([A-Za-z-+/]+);base64,(.+)$/);
    if (!matches) return res.status(400).json("Invalid format");

    const mimeType = matches[1];
    const buffer = Buffer.from(matches[2], "base64");
    const ext = mimeType.split("/")[1] || "jpg";

    res.set({
      "Content-Type": mimeType,
      "Content-Disposition": `attachment; filename="${user.name.replace(/\s+/g, '_')}_profile.${ext}"`,
      "Content-Length": buffer.length
    });
    res.send(buffer);
  } catch (err) {
    res.status(500).json("Error downloading image");
  }
};
const Corporate = require("../models/corporatenomination");
const Influencer = require("../models/influencernomination");

exports.getMyNomination = async (req, res) => {
  try {
    const corp = await Corporate.findOne({ createdBy: req.user.id });
    const inf = await Influencer.findOne({ createdBy: req.user.id });
    
    res.json({
      corporate: corp,
      influencer: inf
    });
  } catch (err) {
    res.status(500).json("Error fetching nomination status");
  }
};
