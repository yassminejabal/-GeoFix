
const express = require("express");
const router = express.Router();

const statisticsController = require("../controllers/statisticsController");
const { protect } = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

router.get(
  "/secteurs",
  protect,
  allowRoles("client"),
  statisticsController.getSectorStatistics
);

module.exports = router;
