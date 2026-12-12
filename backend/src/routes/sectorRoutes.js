
const express = require("express");
const router = express.Router();

const sectorController = require("../controllers/sectorController");
const { protect } = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

router.get(
  "/",
  protect,
  allowRoles("client"),
  sectorController.getSectors
);
module.exports = router;
