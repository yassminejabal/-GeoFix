
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import * as siteService from "../../services/siteService";
import * as sectorService from "../../services/sectorService";

import LocationPicker from "../../components/maps/LocationPicker";

export default function CreateSitePage() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [address, setAddress] = useState("");
  const [sector, setSector] = useState("");
  const [position, setPosition] = useState(null);


  const [sectors, setSectors] = useState([]);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function fetchSectors() {
      try {
        const data = await sectorService.getSectors();
        setSectors(data);
      } catch (err) {
        setError("Erreur lors du chargement des secteurs");
      } finally {
        setLoading(false);
      }
    }

    fetchSectors();
  }, []);
  async function handleSubmit(e) {
    e.preventDefault();

    setError("");

    if (!nom.trim()) {
      setError("Le nom du site est obligatoire");
      return;
    }

    if (!sector) {
      setError("Veuillez sélectionner un secteur");
      return;
    }

    if (!position) {
      setError("Veuillez sélectionner une position sur la carte");
      return;
    }

    try {
      setSaving(true);

      await siteService.createSite({
        nom,
        address,
        sector,
        longitude: position.lng,
        latitude: position.lat,
      });

      navigate("/client/sites");
    } catch (err) {
      setError(
        err.message ||
        "Erreur lors de la création du site"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <p>Chargement des secteurs...</p>;
  }

  return (
    <section>
      <h1>Créer un site</h1>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom du site</label>
          <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Nom du site"
          />
        </div>

        <div>
          <label>Adresse</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Adresse du site"
          />
        </div>

        <div>
          <label>Secteur</label>
          <select value={sector} onChange={(e) => setSector(e.target.value)}>
            <option value="">Choisir un secteur</option>
            {sectors.map((s) => (
              <option key={s._id} value={s._id}>
                {s.libelle}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Position sur la carte</label>

          <LocationPicker
            position={position}
            onChange={setPosition}
          />
        </div>
        <button type="submit" disabled={saving}>
          {saving ? "Enregistrement..." : "Créer le site"}
        </button>

        <button
          type="button"
          onClick={() => navigate("/client/sites")}
        >
          Annuler
        </button>
      </form>
    </section>
  );
}
