
const authService = require("../services/authService");
const asyncHandler = require("../utils/asyncHandler");

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const result = await authService.login(email, password);

  res.status(200).json({
    status: "success",
    message: "Connexion réussie",
    token: result.token,
    data: {
      user: result.user
    }
  });
});

const getMe = asyncHandler(async (req, res) => {
  const user = await authService.getCurrentUser(req.user._id);

  res.status(200).json({
    status: "success",
    data: { user }
  });
});

module.exports = {
  login,
  getMe
};
