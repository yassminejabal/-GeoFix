
const express = require("express");
const router = express.Router();

const interventionController = require("../controllers/interventionController");

const { protect } = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

const {
  createInterventionValidator,
  statusValidator,
  noteValidator
} = require("../validators/interventionValidator");

router.use(protect);

router.get("/", interventionController.getInterventions);

router.post(
  "/",
  allowRoles("client"),
  createInterventionValidator,
  interventionController.createIntervention
);

router.get("/:id", interventionController.getInterventionById);

router.patch(
  "/:id/prise-en-charge",
  allowRoles("technicien"),
  interventionController.takeIntervention
);

router.patch(
  "/:id/statut",
  allowRoles("technicien"),
  statusValidator,
  interventionController.updateStatus
);

router.post(
  "/:id/notes",
  allowRoles("client", "technicien"),
  noteValidator,
  interventionController.addNote
);

module.exports = router;
