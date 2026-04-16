const router = require("express").Router();
const controller = require("../controllers/influencercontroller");
const auth = require("../middleware/authmiddleware");

router.post("/", auth, controller.apply);
router.get("/", controller.getApproved);

module.exports = router;