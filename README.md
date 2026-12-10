
# GeoAssist Backend

API REST pour la gestion des interventions techniques de proximité.

## Technologies

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Jest
- Supertest

## Installation

Cloner le projet puis installer les dépendances :

```bash
npm install
```

Créer un fichier `.env` à partir de `.env.example`.

Configurer les variables d'environnement :

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/geoassist
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

## Démarrage

Mode développement :

```bash
npm run dev
```

Mode production :

```bash
npm start
```

## Seed

Pour ajouter les données de test :

```bash
npm run seed
```

Comptes de test :

- client1@geoassist.com
- client2@geoassist.com
- tech1@geoassist.com
- tech2@geoassist.com

Mot de passe : GeoAssist123!

## Tests

```bash
npm test
```

## API Endpoints

### Authentication

| Method | Endpoint |
|---|---|
| POST | /api/auth/login |
| GET | /api/auth/me |

### Sectors

| Method | Endpoint |
|---|---|
| GET | /api/secteurs |

### Sites

| Method | Endpoint |
|---|---|
| GET | /api/sites |
| POST | /api/sites |
| PATCH | /api/sites/:id |

### Interventions

| Method | Endpoint |
|---|---|
| GET | /api/interventions |
| POST | /api/interventions |
| GET | /api/interventions/:id |
| PATCH | /api/interventions/:id/prise-en-charge |
| PATCH | /api/interventions/:id/statut |
| POST | /api/interventions/:id/notes |

### Technicians

| Method | Endpoint |
|---|---|
| GET | /api/techniciens/interventions-proches |
| PATCH | /api/techniciens/me/position |
| PATCH | /api/techniciens/me/disponibilite |

### Statistics

| Method | Endpoint |
|---|---|
| GET | /api/statistiques/secteurs |

## Roles

- client
- technicien

## Intervention statuses

- a_prendre_en_charge
- affectee
- en_cours
- terminee
