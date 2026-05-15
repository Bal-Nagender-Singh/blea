const router = require("express").Router();
const controller = require("../controllers/profilecontroller");
const auth = require("../middleware/authmiddleware");
const role = require("../middleware/rolemiddleware");

router.put("/pic", auth, controller.uploadProfilePic);
router.get("/pic/:userId", auth, controller.getProfilePic);
router.get("/pic/:userId/download", auth, role("admin"), controller.downloadProfilePic);
router.get("/my-nomination", auth, controller.getMyNomination);

module.exports = router;
