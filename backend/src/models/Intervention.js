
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

const noteSchema = new mongoose.Schema(
  {
    auteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    role: {
      type: String,
      enum: ["client", "technicien"],
      required: true
    },

    texte: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 1000
    },

    date: {
      type: Date,
      default: Date.now
    }
  }
);

const historiqueSchema = new mongoose.Schema(
  {
    statut: {
      type: String,
      enum: [
        "a_prendre_en_charge",
        "affectee",
        "en_cours",
        "terminee"
      ],
      required: true
    },

    acteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    date: {
      type: Date,
      default: Date.now
    }
  }
);
// -------------------------------------------------------------------------------------
const interventionSchema = new mongoose.Schema(
  {
    titre: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    site: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Site",
      required: true
    },

    secteur: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Secteur",
      required: true
    },

    technicien: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null
    },

    location: {
      type: locationSchema,
      required: true
    },

    statut: {
      type: String,
      enum: [
        "a_prendre_en_charge",
        "affectee",
        "en_cours",
        "terminee"
      ],
      default: "a_prendre_en_charge",
      required: true
    },
// la date de tirminer la tache au change le status
    dateCloture: {
      type: Date,
      default: null
    },

    notes: {
      type: [noteSchema],
      default: []
    },

    historique: {
      type: [historiqueSchema],
      default: []
    }
  },
  {
    timestamps: true
  }
);

interventionSchema.index({ location: "2dsphere" });

interventionSchema.index({ statut: 1, secteur: 1 });
interventionSchema.index({ client: 1, createdAt: -1 });
interventionSchema.index({ technicien: 1, statut: 1 });

module.exports = mongoose.model(
  "Intervention",
  interventionSchema
);
