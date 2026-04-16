const router = require("express").Router();
const controller = require("../controllers/admincontroller");

router.put("/:id/approve", controller.approve);
router.delete("/:id/reject", controller.reject);

module.exports = router;
