
const interventionService = require("../services/interventionService");
const asyncHandler = require("../utils/asyncHandler");

const getInterventions = asyncHandler(async (req, res) => {
  const interventions = await interventionService.getInterventions(
    req.user,
    req.query
  );

  res.status(200).json({
    status: "success",
    results: interventions.length,
    data: { interventions }
  });
});

const createIntervention = asyncHandler(async (req, res) => {
  const intervention = await interventionService.createIntervention(
    req.user._id,
    req.body
  );

  res.status(201).json({
    status: "success",
    message: "Intervention créée avec succès",
    data: { intervention }
  });
});

const getInterventionById = asyncHandler(async (req, res) => {
  const intervention = await interventionService.getInterventionById(
    req.user,
    req.params.id
  );

  res.status(200).json({
    status: "success",
    data: { intervention }
  });
});

const takeIntervention = asyncHandler(async (req, res) => {
  const intervention = await interventionService.takeIntervention(
    req.user._id,
    req.params.id
  );

  res.status(200).json({
    status: "success",
    message: "Intervention prise en charge",
    data: { intervention }
  });
});

const updateStatus = asyncHandler(async (req, res) => {
  const intervention = await interventionService.updateStatus(
    req.user._id,
    req.params.id,
    req.body.statut
  );

  res.status(200).json({
    status: "success",
    message: "Statut mis à jour",
    data: { intervention }
  });
});

const addNote = asyncHandler(async (req, res) => {
  const intervention = await interventionService.addNote(
    req.user,
    req.params.id,
    req.body.texte
  );

  res.status(201).json({
    status: "success",
    message: "Note ajoutée",
    data: { intervention }
  });
});

module.exports = {
  getInterventions,
  createIntervention,
  getInterventionById,
  takeIntervention,
  updateStatus,
  addNote
};
