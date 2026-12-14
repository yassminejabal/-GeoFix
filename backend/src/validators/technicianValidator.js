
const { body, validationResult } = require("express-validator");

const validateRequest = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      status: "error",
      message: "Données invalides",
      errors: errors.array()
    });
  }

  next();
};

const positionValidator = [
  body("longitude")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude invalide"),

  body("latitude")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude invalide"),

  validateRequest
];

const availabilityValidator = [
  body("disponible")
    .isBoolean()
    .withMessage("Disponibilité invalide"),

  validateRequest
];

module.exports = {
  positionValidator,
  availabilityValidator
};
