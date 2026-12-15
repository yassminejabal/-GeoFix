const ApiError = require("../utils/ApiError");
const notFound = (req, res, next) => {
  next(
    new ApiError(
      404,
      `Route introuvable: ${req.method} ${req.originalUrl}`
    )
  );
};
module.exports = notFound;