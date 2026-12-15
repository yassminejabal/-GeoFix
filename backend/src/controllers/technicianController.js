
const technicianService = require("../services/technicianService");
const asyncHandler = require("../utils/asyncHandler");

const updatePosition = asyncHandler(async (req, res) => {
  const technician = await technicianService.updatePosition(
    req.user._id,
    req.body.longitude,
    req.body.latitude
  );

  res.status(200).json({
    status: "success",
    message: "Position mise à jour",
    data: { technician }
  });
});

const updateAvailability = asyncHandler(async (req, res) => {
  const technician = await technicianService.updateAvailability(
    req.user._id,
    req.body.disponible
  );

  res.status(200).json({
    status: "success",
    message: "Disponibilité mise à jour",
    data: { technician }
  });
});

const getNearbyInterventions = asyncHandler(async (req, res) => {
  const interventions =
    await technicianService.getNearbyInterventions(
      req.user._id,
      req.query.radius || 10
    );

  res.status(200).json({
    status: "success",
    results: interventions.length,
    data: { interventions }
  });
});

module.exports = {
  updatePosition,
  updateAvailability,
  getNearbyInterventions
};
