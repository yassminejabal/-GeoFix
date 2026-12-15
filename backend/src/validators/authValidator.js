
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

  const loginValidator = [
    body("email").isEmail().withMessage("Email invalide"),
    body("password").notEmpty().withMessage("Mot de passe obligatoire"),
    validateRequest
  ];

  module.exports = {
    loginValidator
  };