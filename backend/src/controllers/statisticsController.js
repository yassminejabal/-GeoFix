
const statisticsService = require("../services/statisticsService");
const asyncHandler = require("../utils/asyncHandler");

const getSectorStatistics = asyncHandler(async (req, res) => {
  const statistiques =
    await statisticsService.getSectorStatistics(
      req.user._id,
      req.query.startDate,
      req.query.endDate
    );

  res.status(200).json({
    status: "success",
    results: statistiques.length,
    data: { statistiques }
  });
});

module.exports = {
  getSectorStatistics
};
