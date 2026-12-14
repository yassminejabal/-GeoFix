
const express = require("express");
const router = express.Router();

const technicianController = require("../controllers/technicianController");

const { protect } = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

const {
  positionValidator,
  availabilityValidator
} = require("../validators/technicianValidator");

router.use(protect, allowRoles("technicien"));

router.get(
  "/interventions-proches",
  technicianController.getNearbyInterventions
);

router.patch(
  "/me/position",
  positionValidator,
  technicianController.updatePosition
);

router.patch(
  "/me/disponibilite",
  availabilityValidator,
  technicianController.updateAvailability
);

module.exports = router;