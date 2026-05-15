const router = require("express").Router();
const controller = require("../controllers/admincontroller");
const auth = require("../middleware/authmiddleware");
const role = require("../middleware/rolemiddleware");

router.use(auth, role("admin"));

router.get("/all", controller.getAllData);
router.get("/pending", controller.getPending);
router.put("/:id/approve", controller.approve);
router.delete("/:id/reject", controller.reject);
router.put("/:id/update", controller.updateNomination);

// User & Vote Database Routes
router.put("/user/:id", controller.updateUser);
router.delete("/user/:id", controller.deleteUser);
router.put("/user/:id/role", controller.updateUserRole);
router.put("/:id/reset-votes", controller.resetVotes);
router.delete("/vote/:id", controller.deleteVote);

module.exports = router;
