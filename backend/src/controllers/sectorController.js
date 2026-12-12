
const sectorService = require("../services/sectorService");
const asyncHandler = require("../utils/asyncHandler");

const getSectors = asyncHandler(async (req, res) => {
  const secteurs = await sectorService.getActiveSectors();
  res.status(200).json({
    status: "success",
    results: secteurs.length,
    data: { secteurs }
  });
});
module.exports = {
  getSectors
};