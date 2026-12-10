
const ApiError = require("../utils/ApiError");

const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(
        new ApiError(403, "Vous n'avez pas la permission")
      );
    }

    next();
  };
};

module.exports = { allowRoles };
