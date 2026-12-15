
const express = require("express");
const router = express.Router();

const authController = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const { loginValidator } = require("../validators/authValidator");

router.post("/login", loginValidator, authController.login);
router.get("/me", protect, authController.getMe);


module.exports = router;