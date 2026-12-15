const mongoose = require("mongoose");
const Intervention = require("../models/Intervention");
const ApiError = require("../utils/ApiError");

const getSectorStatistics = async (clientId, startDate, endDate) => {
  const start = new Date(startDate);
  const end = new Date(endDate);

    if (
    !startDate ||
    !endDate ||
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    start > end
  ) {
    throw new ApiError(400, "Période invalide");
  }

  end.setUTCHours(23, 59, 59, 999);

  return Intervention.aggregate([
    {
      $match: {
        client: new mongoose.Types.ObjectId(clientId),
        createdAt: { $gte: start, $lte: end }
      }
    },

    {
      $group: {
        _id: "$secteur",
        total: { $sum: 1 },
        terminees: {
          $sum: { $cond: [{ $eq: ["$statut", "terminee"] }, 1, 0] }
        },
        dureeMoyenneMinutes: {
          $avg: {
            $cond: [
              {
                $and: [
                  { $eq: ["$statut", "terminee"] },
                  { $ne: ["$dateCloture", null] }
                ]
              },
              {
                $divide: [{ $subtract: ["$dateCloture", "$createdAt"] }, 60000]
              },
              null
            ]
          }
        }
      }
    },

    {
      $lookup: {
        from: "secteurs",
        localField: "_id",
        foreignField: "_id",
        as: "secteur"
      }
    },
    { $unwind: "$secteur" },

    {
      $project: {
        _id: 0,
        secteurId: "$_id",
        secteur: "$secteur.libelle",
        code: "$secteur.code",
        actif: "$secteur.actif",
        total: 1,
        terminees: 1,
        dureeMoyenneMinutes: {
          $cond: [
            { $eq: ["$dureeMoyenneMinutes", null] },
            null,
            { $round: ["$dureeMoyenneMinutes", 0] }
          ]
        }
      }
    },

    { $sort: { total: -1 } }
  ]);
};

module.exports = { getSectorStatistics };