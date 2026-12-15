
const siteService = require("../services/siteService");
const asyncHandler = require("../utils/asyncHandler");

const getSites = asyncHandler(async (req, res) => {
  const sites = await siteService.getSites(req.user._id);

  res.status(200).json({
    status: "success",
    results: sites.length,
    data: { sites }
  });
});

const createSite = asyncHandler(async (req, res) => {
  const site = await siteService.createSite(
    req.user._id,
    req.body
  );

  res.status(201).json({
    status: "success",
    message: "Site créé avec succès",
    data: { site }
  });
});

const updateSite = asyncHandler(async (req, res) => {
  const site = await siteService.updateSite(
    req.user._id,
    req.params.id,
    req.body
  );

  res.status(200).json({
    status: "success",
    message: "Site modifié avec succès",
    data: { site }
  });
});


module.exports = {
  getSites,
  createSite,
  updateSite
};
