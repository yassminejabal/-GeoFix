
const express = require("express");
const cors = require("cors");

const router = require("./routes/router");
const errorMiddleware = require("./middlewares/errorMiddleware");
// const siteController = require("./controllers/siteController")
const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173"
}));

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "GeoFix travaille bien"
  });
});

app.use("/api", router);

app.use((req, res) => {
  res.status(404).json({
    status: "error",
    message: "Route not found"
  });
});

app.use(errorMiddleware);

module.exports = app;
