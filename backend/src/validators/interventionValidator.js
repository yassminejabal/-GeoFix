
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

const createInterventionValidator = [
  body("titre")
    .trim()
    .notEmpty()
    .withMessage("Titre obligatoire"),

  body("description")
    .trim()
    .notEmpty()
    .withMessage("Description obligatoire"),

  body("site")
    .isMongoId()
    .withMessage("Site invalide"),

  validateRequest
];

const statusValidator = [
  body("statut")
    .isIn(["en_cours", "terminee"])
    .withMessage("Statut invalide"),

  validateRequest
];

const noteValidator = [
  body("texte")
    .trim()
    .isLength({ min: 1, max: 1000 })
    .withMessage("La note doit contenir entre 1 et 1000 caractères"),

  validateRequest
];

module.exports = {
  createInterventionValidator,
  statusValidator,
  noteValidator
};
