const { getSectorStatistics } = require("../services/statisticsService");

exports.getSectorStats = async (req, res, next) => {
  try {
    const stats = await getSectorStatistics(
      req.user._id,
      req.query.from,
      req.query.to
    );
    res.status(200).json({ status: "success", data: { stats } });
  } catch (err) {
    next(err);
  }
};