const router = require("express").Router();
const controller = require("../controllers/votecontroller");
const auth = require("../middleware/authmiddleware");

router.post("/", auth, controller.vote);

module.exports = router;