
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("../models/User");
const Secteur = require("../models/Secteur");
const Site = require("../models/Site");
const Intervention = require("../models/Intervention");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log("MongoDB connected");
};

const seedDatabase = async () => {
  try {
    await connectDB();
    await Promise.all([
      User.deleteMany({}),
      Secteur.deleteMany({}),
      Site.deleteMany({}),
      Intervention.deleteMany({})
    ]);

    console.log("Old data deleted");

    const password = await bcrypt.hash("GeoAssist123!", 10);

    const clients = await User.insertMany([
      {
        nom: "Client One",
        email: "client1@geoassist.com",
        password,
        role: "client"
      },
      {
        nom: "Client Two",
        email: "client2@geoassist.com",
        password,
        role: "client"
      }
    ]);

    const technicians = await User.insertMany([
      {
        nom: "Technicien One",
        email: "tech1@geoassist.com",
        password,
        role: "technicien",
        disponible: true,
        location: {
          type: "Point",
          coordinates: [-7.5898, 33.5731]
        },
        locationUpdatedAt: new Date()
      },
      {
        nom: "Technicien Two",
        email: "tech2@geoassist.com",
        password,
        role: "technicien",
        disponible: true,
        location: {
          type: "Point",
          coordinates: [-7.6200, 33.5900]
        },
        locationUpdatedAt: new Date()
      }
    ]);

    const sectors = await Secteur.insertMany([
      { code: "ELEC", libelle: "Électricité", actif: true },
      { code: "PLOM", libelle: "Plomberie", actif: true },
      { code: "CLIM", libelle: "Climatisation", actif: true }
    ]);

    const sites = await Site.insertMany([
      {
        nom: "Site Casablanca 1",
        adresse: "Maarif, Casablanca",
        client: clients[0]._id,
        secteur: sectors[0]._id,
        location: { type: "Point", coordinates: [-7.5898, 33.5731] }
      },
      {
        nom: "Site Casablanca 2",
        adresse: "Anfa, Casablanca",
        client: clients[0]._id,
        secteur: sectors[1]._id,
        location: { type: "Point", coordinates: [-7.6200, 33.5900] }
      },
      {
        nom: "Site Casablanca 3",
        adresse: "Sidi Maarouf, Casablanca",
        client: clients[0]._id,
        secteur: sectors[2]._id,
        location: { type: "Point", coordinates: [-7.6500, 33.5400] }
      },
      {
        nom: "Site Casablanca 4",
        adresse: "Bourgogne, Casablanca",
        client: clients[1]._id,
        secteur: sectors[0]._id,
        location: { type: "Point", coordinates: [-7.6100, 33.6000] }
      },
      {
        nom: "Site Casablanca 5",
        adresse: "Ain Diab, Casablanca",
        client: clients[1]._id,
        secteur: sectors[1]._id,
        location: { type: "Point", coordinates: [-7.6800, 33.5700] }
      },
      {
        nom: "Site Casablanca 6",
        adresse: "Hay Hassani, Casablanca",
        client: clients[1]._id,
        secteur: sectors[2]._id,
        location: { type: "Point", coordinates: [-7.6700, 33.5500] }
      }
    ]);

    const interventionData = [
      {
        titre: "Panne électrique",
        description: "Coupure électrique dans le bâtiment.",
        client: clients[0]._id,
        site: sites[0],
        statut: "a_prendre_en_charge"
      },
      {
        titre: "Fuite d'eau",
        description: "Fuite dans la salle de bain.",
        client: clients[0]._id,
        site: sites[1],
        statut: "a_prendre_en_charge"
      },
      {
        titre: "Climatisation en panne",
        description: "La climatisation ne démarre plus.",
        client: clients[0]._id,
        site: sites[2],
        statut: "affectee",
        technicien: technicians[0]._id
      },
      {
        titre: "Problème de câblage",
        description: "Un câble électrique est endommagé.",
        client: clients[0]._id,
        site: sites[0],
        statut: "en_cours",
        technicien: technicians[0]._id
      },
      {
        titre: "Robinet défectueux",
        description: "Le robinet présente une fuite.",
        client: clients[0]._id,
        site: sites[1],
        statut: "terminee",
        technicien: technicians[1]._id
      },
      {
        titre: "Panne tableau électrique",
        description: "Le tableau électrique doit être vérifié.",
        client: clients[1]._id,
        site: sites[3],
        statut: "a_prendre_en_charge"
      },
      {
        titre: "Canalisation bouchée",
        description: "Canalisation principale bouchée.",
        client: clients[1]._id,
        site: sites[4],
        statut: "a_prendre_en_charge"
      },
      {
        titre: "Climatiseur bruyant",
        description: "Le climatiseur produit un bruit anormal.",
        client: clients[1]._id,
        site: sites[5],
        statut: "affectee",
        technicien: technicians[1]._id
      },
      {
        titre: "Installation électrique",
        description: "Vérification de l'installation électrique.",
        client: clients[1]._id,
        site: sites[3],
        statut: "en_cours",
        technicien: technicians[0]._id
      },
      {
        titre: "Réparation plomberie",
        description: "Réparation d'une canalisation.",
        client: clients[0]._id,
        site: sites[1],
        statut: "terminee",
        technicien: technicians[1]._id
      }
    ];

    const interventions = interventionData.map((data) => {
      const now = new Date();
      const historique = [
        {
          statut: "a_prendre_en_charge",
          acteur: data.client,
          date: now
        }
      ];

      if (["affectee", "en_cours", "terminee"].includes(data.statut)) {
        historique.push({
          statut: "affectee",
          acteur: data.technicien,
          date: new Date(now.getTime() + 60 * 1000)
        });
      }

      if (["en_cours", "terminee"].includes(data.statut)) {
        historique.push({
          statut: "en_cours",
          acteur: data.technicien,
          date: new Date(now.getTime() + 120 * 1000)
        });
      }

      if (data.statut === "terminee") {
        historique.push({
          statut: "terminee",
          acteur: data.technicien,
          date: new Date(now.getTime() + 180 * 1000)
        });
      }

      const { site, ...rest } = data;

      return {
        ...rest,
        site: site._id,
        secteur: site.secteur,
        location: site.location,
        historique,
        dateCloture:
          data.statut === "terminee"
            ? new Date(now.getTime() + 180 * 1000)
            : null
      };
    });

    await Intervention.insertMany(interventions);

    console.log("================================");
    console.log("GeoAssist database seeded!");
    console.log("Clients: 2");
    console.log("Technicians: 2");
    console.log("Sectors: 3");
    console.log("Sites: 6");
    console.log("Interventions: 10");
    console.log("================================");
    console.log("Test password: GeoAssist123!");

  } catch (error) {
    console.error("Seeder error:", error);
  } finally {
    await mongoose.disconnect();
  }
};

seedDatabase();
