
const express = require("express");
const router = express.Router();

const authRoutes = require("./authRoutes");
const sectorRoutes = require("./sectorRoutes");
const siteRoutes = require("./siteRoutes");
const siteController = require("../controllers/siteController");

const interventionRoutes = require("./interventionRoutes");
const technicianRoutes = require("./technicianRoutes");
const statisticsRoutes = require("./statisticsRoutes");
const { protect } = require("../middlewares/authMiddleware");

router.use("/auth", authRoutes);
router.use("/secteurs", sectorRoutes);

router.use("/sites", siteRoutes);

router.use("/interventions", interventionRoutes);
router.use("/techniciens", technicianRoutes);
router.use("/statistiques", statisticsRoutes);
module.exports = router;
