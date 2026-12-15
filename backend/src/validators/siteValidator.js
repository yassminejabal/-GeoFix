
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

const siteValidator = [
  body("nom")
    .trim()
    .notEmpty()
    .withMessage("Nom du site obligatoire"),

  body("adresse")
    .trim()
    .notEmpty()
    .withMessage("Adresse obligatoire"),

  body("secteur")
    .isMongoId()
    .withMessage("Secteur invalide"),

  body("longitude")
    .isFloat({ min: -180, max: 180 })
    .withMessage("Longitude invalide"),

  body("latitude")
    .isFloat({ min: -90, max: 90 })
    .withMessage("Latitude invalide"),

  validateRequest
];

const updateSiteValidator = [
  body("nom")
    .optional()
    .trim()
    .notEmpty(),

  body("adresse")
    .optional()
    .trim()
    .notEmpty(),

  body("secteur")
    .optional()
    .isMongoId(),

  body("longitude")
    .optional()
    .isFloat({ min: -180, max: 180 }),

  body("latitude")
    .optional()
    .isFloat({ min: -90, max: 90 }),

  validateRequest
];

module.exports = {
  siteValidator,
  updateSiteValidator
};
