const router = require("express").Router();
const controller = require("../controllers/publiccontroller");

router.get("/nominees", controller.getNominees);
router.get("/leaderboard", controller.getLeaderboard);

module.exports = router;