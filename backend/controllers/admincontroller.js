const Corporate = require("../models/corporatenomination");
const Influencer = require("../models/influencernomination");
const User = require("../models/user");
const Vote = require("../models/vote");
const sendEmail = require("../utils/email");

exports.getAllData = async (req, res) => {
  try {
    const corporate = await Corporate.find({});
    const influencer = await Influencer.find({});
    const users = await User.find({}, '-password');
    const votes = await Vote.find({});

    // Populate voter names for the votes list
    const enrichedVotes = await Promise.all(votes.map(async (v) => {
      const voter = users.find(u => u._id.toString() === v.userId.toString());
      let nominee;
      if (v.category === 'corporate') {
        nominee = corporate.find(n => n._id.toString() === v.nomineeId.toString());
      } else {
        nominee = influencer.find(n => n._id.toString() === v.nomineeId.toString());
      }
      return {
        ...v.toObject(),
        voterName: voter ? voter.name : 'Unknown',
        voterEmail: voter ? voter.email : 'N/A',
        nomineeName: nominee ? nominee.name : 'Deleted Nominee'
      };
    }));

    res.json({ 
      corporate, 
      influencer, 
      users,
      votes: enrichedVotes,
      stats: {
        totalUsers: users.length,
        totalVotes: votes.length,
        pendingCorp: corporate.filter(n => !n.approved).length,
        pendingInf: influencer.filter(n => !n.approved).length
      }
    });
  } catch (err) {
    res.status(500).json("Error fetching all data");
  }
};

exports.getPending = async (req, res) => {
  try {
    const corporate = await Corporate.find({ approved: false });
    const influencer = await Influencer.find({ approved: false });
    res.json({ corporate, influencer });
  } catch (err) {
    res.status(500).json("Error fetching pending nominations");
  }
};

exports.approve = async (req, res) => {
  try {
    const { type } = req.query;
    console.log(`[ADMIN] Approving ${type} nomination: ${req.params.id}`);
    
    const Model = type === "corporate" ? Corporate : Influencer;
    const data = await Model.findByIdAndUpdate(req.params.id, { approved: true }, { returnDocument: 'after' });

    if (!data) {
      console.error("[ADMIN] Nomination not found during approval");
      return res.status(404).json("Nomination not found");
    }

    console.log(`[ADMIN] Nominee: ${data.name}, Email: ${data.email}, UserID: ${data.createdBy}`);

    // Find the user who created the nomination to get their account email as fallback
    const creator = await User.findById(data.createdBy);
    const nomineeEmail = data.email ? data.email.trim() : null;
    const creatorEmail = creator && creator.email ? creator.email.trim() : null;
    const recipientEmail = nomineeEmail || creatorEmail;

    if (recipientEmail) {
      console.log(`[ADMIN] Attempting to send approval email to: ${recipientEmail}`);
      const votingLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/public`;
      const nominationId = data._id.toString().slice(-8).toUpperCase();
      
      await sendEmail({
        email: recipientEmail,
        subject: "Nomination Approved! 🏆",
        message: `Congratulations ${data.name}!\n\nYour nomination for the ${type === 'corporate' ? 'Corporate Leadership' : 'Influencer Excellence'} Award has been APPROVED.\n\nYour Nomination ID is: #${nominationId}\n\nShare this link to your network to vote: ${votingLink}\n\nTell your network to search for your ID (#${nominationId}) and vote for you!`
      });
      console.log("[ADMIN] Approval email sent successfully");
    } else {
      console.warn(`[ADMIN] No email found for nominee ${data.name} (ID: ${data._id})`);
    }

    res.json(data);
  } catch (err) {
    console.error("[ADMIN] Error in approve method:", err);
    res.status(500).json("Error approving nomination");
  }
};

exports.reject = async (req, res) => {
  const { type } = req.query;
  const Model = type === "corporate" ? Corporate : Influencer;
  await Vote.deleteMany({ nomineeId: req.params.id });
  await Model.findByIdAndDelete(req.params.id);
  res.json("Deleted");
};

exports.resetVotes = async (req, res) => {
  const { type } = req.query;
  const Model = type === "corporate" ? Corporate : Influencer;
  await Vote.deleteMany({ nomineeId: req.params.id });
  await Model.findByIdAndUpdate(req.params.id, { votes: 0 });
  res.json("Votes reset");
};

exports.deleteUser = async (req, res) => {
  try {
    const userToDelete = await User.findById(req.params.id);
    if (userToDelete.role === 'admin') return res.status(400).json("Cannot delete admin");
    await Corporate.deleteMany({ createdBy: req.params.id });
    await Influencer.deleteMany({ createdBy: req.params.id });
    await Vote.deleteMany({ userId: req.params.id });
    await User.findByIdAndDelete(req.params.id);
    res.json("User deleted");
  } catch (err) {
    res.status(500).json("Error deleting user");
  }
};

exports.updateUser = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
    res.json(updated);
  } catch (err) {
    res.status(500).json("Error updating user");
  }
};

exports.updateUserRole = async (req, res) => {
  const { role } = req.body;
  await User.findByIdAndUpdate(req.params.id, { role });
  res.json("Role updated");
};

exports.updateNomination = async (req, res) => {
  const { type } = req.query;
  const Model = type === "corporate" ? Corporate : Influencer;
  try {
    const original = await Model.findById(req.params.id);
    const updated = await Model.findByIdAndUpdate(req.params.id, req.body, { returnDocument: 'after' });
    
    // If it was NOT approved before, but IS approved now, send the email
    if (updated && updated.approved && (!original || !original.approved)) {
      console.log(`[ADMIN] Nomination approved via update: ${updated.name}`);
      const creator = await User.findById(updated.createdBy);
      const nomineeEmail = updated.email ? updated.email.trim() : null;
      const creatorEmail = creator && creator.email ? creator.email.trim() : null;
      const recipientEmail = nomineeEmail || creatorEmail;

      if (recipientEmail) {
        const votingLink = `${process.env.FRONTEND_URL || 'http://localhost:5173'}/public`;
        const nominationId = updated._id.toString().slice(-8).toUpperCase();
        
        await sendEmail({
          email: recipientEmail,
          subject: "Nomination Approved! 🏆",
          message: `Congratulations ${updated.name}!\n\nYour nomination for the ${type === 'corporate' ? 'Corporate Leadership' : 'Influencer Excellence'} Award has been APPROVED.\n\nYour Nomination ID is: #${nominationId}\n\nShare this link to your network to vote: ${votingLink}\n\nTell your network to search for your ID (#${nominationId}) and vote for you!`
        });
      }
    }
    
    res.json(updated);
  } catch (err) {
    console.error("[ADMIN] Error updating nomination:", err);
    res.status(500).json("Error updating nomination");
  }
};

exports.deleteVote = async (req, res) => {
  try {
    const vote = await Vote.findById(req.params.id);
    if (!vote) return res.status(404).json("Vote not found");
    
    // Decrement vote count in nominee model
    const Model = vote.category === 'corporate' ? Corporate : Influencer;
    await Model.findByIdAndUpdate(vote.nomineeId, { $inc: { votes: -1 } });
    
    await Vote.findByIdAndDelete(req.params.id);
    res.json("Vote deleted");
  } catch (err) {
    res.status(500).json("Error deleting vote");
  }
};