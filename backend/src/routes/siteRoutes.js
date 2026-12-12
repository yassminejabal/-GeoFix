
const express = require("express");
const router = express.Router();

const siteController = require("../controllers/siteController");
const { protect } = require("../middlewares/authMiddleware");
const { allowRoles } = require("../middlewares/roleMiddleware");

const {
  siteValidator,
  updateSiteValidator
} = require("../validators/siteValidator");

router.use(protect, allowRoles("client"));

router.get("/", siteController.getSites);
router.post("/", siteValidator, siteController.createSite);
router.patch("/:id", updateSiteValidator, siteController.updateSite);

module.exports = router;
