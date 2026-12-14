
const Site = require("../models/Site");
const Secteur = require("../models/Secteur");
const Intervention = require("../models/Intervention");
const ApiError = require("../utils/ApiError");
const { createPoint } = require("../utils/geo");

const getSites = async (clientId) => {
  return Site.find({ client: clientId })
    .populate("secteur", "code libelle")
    .sort({ createdAt: -1 });
};
const createSite = async (clientId, data) => {
  const secteur = await Secteur.findOne({
    _id: data.secteur,
    actif: true
  });
  

  if (!secteur) {
    throw new ApiError(400, "Secteur invalide ou inactif");
  }

  const location = createPoint(
    Number(data.longitude),
    Number(data.latitude)
  );

  return Site.create({
    nom: data.nom,
    adresse: data.adresse,
    client: clientId,
    secteur: secteur._id,
    location
  });
};

const updateSite = async (clientId, siteId, data) => {
  const site = await Site.findOne({
    _id: siteId,
    client: clientId
  });

  if (!site) {
    throw new ApiError(404, "Site introuvable");
  }

  const hasIntervention = await Intervention.exists({
    site: site._id
  });

  if (hasIntervention) {
    if (
      data.secteur !== undefined ||
      data.longitude !== undefined ||
      data.latitude !== undefined
    ) {
      throw new ApiError(
        409,
        "La localisation et le secteur sont verrouillés"
      );
    }
  } else {
    if (data.secteur !== undefined) {
      const secteur = await Secteur.findOne({
        _id: data.secteur,
        actif: true
      });

      if (!secteur) {
        throw new ApiError(400, "Secteur invalide ou inactif");
      }

      site.secteur = secteur._id;
    }

    if (
      data.longitude !== undefined ||
      data.latitude !== undefined
    ) {
      if (
        data.longitude === undefined ||
        data.latitude === undefined
      ) {
        throw new ApiError(
          400,
          "Longitude et latitude sont obligatoires ensemble"
        );
      }

      site.location = createPoint(
        Number(data.longitude),
        Number(data.latitude)
      );
    }
  }

  if (data.nom !== undefined) site.nom = data.nom;
  if (data.adresse !== undefined) site.adresse = data.adresse;

  await site.save();

  return site.populate("secteur", "code libelle");
};

module.exports = {
  getSites,
  createSite,
  updateSite
};
