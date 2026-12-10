const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");

const JWT_SECRET = process.env.JWT_SECRET;

const protect = async (req, res, next) => {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith("Bearer ")) {
    return next(new ApiError(401, "Authentification requise"));
  }

  try {
    const token = authorization.split(" ")[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    const user = await User.findById(decoded.id).select(
      "nom email role disponible location locationUpdatedAt"
    );

    if (!user) {
      return next(new ApiError(401, "Utilisateur introuvable"));
    }

    req.user = user;
    next();
  } catch (error) {
    next(new ApiError(401, "Token invalide ou expiré"));
  }
};

module.exports = { protect };