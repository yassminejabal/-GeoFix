
const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Point"],
      required: true,
      default: "Point"
    },

    coordinates: {
      type: [Number],
      required: true,
      validate: {
        validator: function (coordinates) {
          if (!Array.isArray(coordinates) || coordinates.length !== 2) {
            return false;
          }

          const [longitude, latitude] = coordinates;

          return (
            Number.isFinite(longitude) &&
            Number.isFinite(latitude) &&
            longitude >= -180 &&
            longitude <= 180 &&
            latitude >= -90 &&
            latitude <= 90
          );
        },
        message: "Coordonnées GeoJSON invalides"
      }
    }
  },
  {
    _id: false
  }
);

const siteSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true
    },

    adresse: {
      type: String,
      required: true,
      trim: true
    },

    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    secteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Secteur",
      required: true
    },

    location: {
      type: locationSchema,
      required: true
    }
  },
  {
    timestamps: true
  }
);

siteSchema.index({ location: "2dsphere" });
siteSchema.index({ client: 1 });
module.exports = mongoose.model("Site", siteSchema);
