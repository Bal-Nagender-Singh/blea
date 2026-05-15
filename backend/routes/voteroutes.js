const router = require("express").Router();
const controller = require("../controllers/votecontroller");
const auth = require("../middleware/authmiddleware");

router.post("/", auth, controller.vote);
router.delete("/remove", auth, controller.removeVote);
router.get("/my-vote", auth, controller.getMyVote);

module.exports = router;