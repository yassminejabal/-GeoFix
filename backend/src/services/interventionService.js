
const mongoose = require("mongoose");
const Intervention = require("../models/Intervention");
const Site = require("../models/Site");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const { calculateDistance } = require("../utils/geo");

const getInterventions = async (user, filters = {}) => {
  const query = {};
  if (user.role === "client") {
    query.client = user._id;
  } else {
    query.technicien = user._id;
  }
  if (filters.statut) query.statut = filters.statut;
  if (filters.secteur) query.secteur = filters.secteur;

  return Intervention.find(query)
    .populate("site", "nom adresse")
    .populate("secteur", "code libelle")
    .populate("technicien", "nom email")
    .sort({ createdAt: -1 });
};

const createIntervention = async (clientId, data) => {
  const site = await Site.findOne({
    _id: data.site,
    client: clientId
  });

  if (!site) {
    throw new ApiError(404, "Site introuvable");
  }

  const intervention = await Intervention.create({
    titre: data.titre,
    description: data.description,
    client: clientId,
    site: site._id,
    secteur: site.secteur,
    location: {
      type: "Point",
      coordinates: [...site.location.coordinates]
    },
    statut: "a_prendre_en_charge",
    historique: [
      {
        statut: "a_prendre_en_charge",
        acteur: clientId,
        date: new Date()
      }
    ]
  });
  return intervention;
};

const getInterventionById = async (user, interventionId) => {
  const intervention = await Intervention.findById(interventionId)
    .populate("client", "nom email")
    .populate("technicien", "nom email")
    .populate("site", "nom adresse")
    .populate("secteur", "code libelle")
    .populate("notes.auteur", "nom role")
    .populate("historique.acteur", "nom role");

  if (!intervention) {
    throw new ApiError(404, "Intervention introuvable");
  }

  const isClient =
    user.role === "client" &&
    intervention.client._id.toString() === user._id.toString();

  const isTechnician =
    user.role === "technicien" &&
    intervention.technicien &&
    intervention.technicien._id.toString() === user._id.toString();

    
  if (!isClient && !isTechnician) {
    throw new ApiError(403, "Accès refusé à cette intervention");
  }

  return intervention;
};

const takeIntervention = async (technicianId, interventionId) => {
  const technician = await User.findById(technicianId);

  if (!technician || technician.role !== "technicien") {
    throw new ApiError(404, "Technicien introuvable");
  }

  if (!technician.disponible || !technician.location) {
    throw new ApiError(409, "Technicien non disponible ou sans position");
  }

  const activeMission = await Intervention.exists({
    technicien: technicianId,
    statut: { $in: ["affectee", "en_cours"] }
  });

  if (activeMission) {
    throw new ApiError(409, "Vous avez déjà une mission active");
  }

  const intervention = await Intervention.findOneAndUpdate(
    {
      _id: interventionId,
      statut: "a_prendre_en_charge",
      technicien: null,
      location: {
        $exists: true
      }
    },
    {
      $set: {
        technicien: technicianId,
        statut: "affectee"
      },
      $push: {
        historique: {
          statut: "affectee",
          acteur: technicianId,
          date: new Date()
        }
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!intervention) {
    throw new ApiError(
      409,
      "Cette intervention n'est plus disponible"
    );
  }

  const distance = calculateDistance(
    technician.location,
    intervention.location
  );

  if (distance > 50) {
    await Intervention.updateOne(
      {
        _id: intervention._id,
        technicien: technicianId,
        statut: "affectee"
      },
      {
        $set: {
          technicien: null,
          statut: "a_prendre_en_charge"
        },
        $pop: { historique: 1 }
      }
    );

    throw new ApiError(
      409,
      "Cette intervention est trop éloignée"
    );
  }

  return intervention;
};

const updateStatus = async (
  technicianId,
  interventionId,
  newStatus
) => {
  if (!["en_cours", "terminee"].includes(newStatus)) {
    throw new ApiError(400, "Statut demandé invalide");
  }

  const intervention = await Intervention.findOne({
    _id: interventionId,
    technicien: technicianId
  });

  if (!intervention) {
    throw new ApiError(404, "Intervention introuvable");
  }

  const validTransition =
    (intervention.statut === "affectee" &&
      newStatus === "en_cours") ||
    (intervention.statut === "en_cours" &&
      newStatus === "terminee");

  if (!validTransition) {
    throw new ApiError(409, "Transition de statut impossible");
  }

  const update = {
    statut: newStatus
  };

  if (newStatus === "terminee") {
    update.dateCloture = new Date();
  }

  const updated = await Intervention.findOneAndUpdate(
    {
      _id: interventionId,
      technicien: technicianId,
      statut: intervention.statut
    },
    {
      $set: update,
      $push: {
        historique: {
          statut: newStatus,
          acteur: technicianId,
          date: new Date()
        }
      }
    },
    {
      new: true,
      runValidators: true
    }
  );

  if (!updated) {
    throw new ApiError(409, "Intervention modifiée simultanément");
  }

  return updated;
};

const addNote = async (user, interventionId, texte) => {
  if (!texte || !texte.trim() || texte.trim().length > 1000) {
    throw new ApiError(400, "Note invalide (1 à 1000 caractères)");
  }

  const query = {
    _id: interventionId,
    statut: { $ne: "terminee" }
  };

  if (user.role === "client") {
    query.client = user._id;
  } else {
    query.technicien = user._id;
  }

  const intervention = await Intervention.findOneAndUpdate(
    query,
    {
      $push: {
        notes: {
          auteur: user._id,
          role: user.role,
          texte: texte.trim(),
          date: new Date()
        }
      }
    },
    { new: true, runValidators: true }
  );

  if (!intervention) {
    throw new ApiError(
      404,
      "Intervention introuvable ou clôturée"
    );
  }

  return intervention;
};

module.exports = {
  getInterventions,
  createIntervention,
  getInterventionById,
  takeIntervention,
  updateStatus,
  addNote
};
