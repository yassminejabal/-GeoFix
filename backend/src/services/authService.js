
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const ApiError = require("../utils/ApiError");
const { generateToken } = require("../utils/jwt");

const login = async (email, password) => {
  const user = await User.findOne({
    email: email.toLowerCase().trim()
  }).select("+password");

  if (!user) {
    throw new ApiError(401, "Email ou mot de passe incorrect");
  }

  const passwordIsValid = await bcrypt.compare(
    password,
    user.password
  );

  if (!passwordIsValid) {
    throw new ApiError(401, "Email ou mot de passe incorrect");
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      _id: user._id,
      nom: user.nom,
      email: user.email,
      role: user.role
    }
  };
};

const getCurrentUser = async (userId) => {
  const user = await User.findById(userId).select(
    "nom email role disponible location locationUpdatedAt"
  );
  if (!user) {
    throw new ApiError(404, "Utilisateur introuvable");
  }
  return user;
};

module.exports = {
  login,
  getCurrentUser
};
