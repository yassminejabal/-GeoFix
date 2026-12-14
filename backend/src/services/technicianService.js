
const mongoose = require("mongoose");
const User = require("../models/User");
const Intervention = require("../models/Intervention");
const ApiError = require("../utils/ApiError");
const { createPoint } = require("../utils/geo");

const updatePosition = async (technicianId, longitude, latitude) => {
  const location = createPoint(
    Number(longitude),
    Number(latitude)
  );

  const technician = await User.findOneAndUpdate(
    {
      _id: technicianId,
      role: "technicien"
    },
    {
      $set: {
        location,
        locationUpdatedAt: new Date()
      }
    },
    {
      new: true,
      runValidators: true
    }
  ).select("nom email role disponible location locationUpdatedAt");

  if (!technician) {
    throw new ApiError(404, "Technicien introuvable");
  }

  return technician;
};

const updateAvailability = async (technicianId, disponible) => {
  if (typeof disponible !== "boolean") {
    throw new ApiError(400, "La disponibilité doit être booléenne");
  }

  const technician = await User.findOneAndUpdate(
    {
      _id: technicianId,
      role: "technicien"
    },
    {
      $set: { disponible }
    },
    {
      new: true,
      runValidators: true
    }
  ).select("nom email role disponible location locationUpdatedAt");

  if (!technician) {
    throw new ApiError(404, "Technicien introuvable");
  }

  return technician;
};

const getNearbyInterventions = async (
  technicianId,
  radiusKm = 10
) => {
  const radius = Number(radiusKm);

  if (!Number.isFinite(radius) || radius < 0.1 || radius > 50) {
    throw new ApiError(400, "Rayon autorisé: entre 0.1 et 50 km");
  }

  const technician = await User.findOne({
    _id: technicianId,
    role: "technicien"
  });

  if (!technician || !technician.disponible || !technician.location) {
    throw new ApiError(409, "Vous devez être disponible avec une position");
  }

  const activeMission = await Intervention.exists({
    technicien: technicianId,
    statut: { $in: ["affectee", "en_cours"] }
  });

  if (activeMission) {
    throw new ApiError(409, "Vous avez déjà une mission active");
  }

  return Intervention.aggregate([
    {
      $geoNear: {
        near: technician.location,
        key: "location",
        distanceField: "distanceMetres",
        maxDistance: radius * 1000,
        spherical: true,
        query: {
          statut: "a_prendre_en_charge",
          technicien: null
        }
      }
    },
    {
      $sort: {
        distanceMetres: 1
      }
    },
    {
      $limit: 5
    },
    {
      $addFields: {
        distanceKm: {
          $round: [
            { $divide: ["$distanceMetres", 1000] },
            2
          ]
        }
      }
    }
  ]);
};

module.exports = {
  updatePosition,
  updateAvailability,
  getNearbyInterventions
};
