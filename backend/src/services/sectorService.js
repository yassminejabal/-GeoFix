
const Secteur = require("../models/Secteur");

const getActiveSectors = async () => {
  return Secteur.find({ actif: true }).sort({ libelle: 1 });
};
module.exports = {
  getActiveSectors  
};