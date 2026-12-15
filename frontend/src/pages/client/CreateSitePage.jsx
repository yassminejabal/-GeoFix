import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Building2, Layers, MapPin, Plus, X } from "lucide-react";

import * as siteService from "../../services/siteService";
import * as sectorService from "../../services/sectorService";

import LocationPicker from "../../components/maps/LocationPicker";

import "./css/CreateSitePage.css";

export default function CreateSitePage() {
  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [adresse, setadresse] = useState("");
  const [secteur, setsecteur] = useState("");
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

    if (!secteur) {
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
        adresse,
        secteur,
        longitude: position.lng,
        latitude: position.lat,
      });

      navigate("/client/sites");
    } catch (err) {
      setError(err.message || "Erreur lors de la création du site");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="create-site-page">
        <div className="create-site-state">
          <span className="create-site-spinner" aria-hidden="true" />
          <p>Chargement des secteurs…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="create-site-page">
      <header className="create-site-header">
        <span className="create-site-eyebrow">GeoFix · Espace client</span>
        <h1 className="create-site-title">Créer un site</h1>
        <p className="create-site-subtitle">
          Ajoutez un nouveau site et placez-le sur la carte pour vos
          interventions techniques.
        </p>
      </header>

      <form className="create-site-form" onSubmit={handleSubmit}>
        {error && <p className="create-site-error">{error}</p>}

        <div className="create-site-fields">
          <div className="create-site-field">
            <label htmlFor="site-nom">Nom du site</label>
            <div className="create-site-input">
              <Building2 size={18} className="create-site-icon" />
              <input
                id="site-nom"
                type="text"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                placeholder="Nom du site"
              />
            </div>
          </div>

          <div className="create-site-field">
            <label htmlFor="site-adresse">Adresse</label>
            <div className="create-site-input">
              <MapPin size={18} className="create-site-icon" />
              <input
                id="site-adresse"
                type="text"
                value={adresse}
                onChange={(e) => setadresse(e.target.value)}
                placeholder="Adresse du site"
              />
            </div>
          </div>

          <div className="create-site-field">
            <label htmlFor="site-secteur">Secteur</label>
            <div className="create-site-input">
              <Layers size={18} className="create-site-icon" />
              <select
                id="site-secteur"
                value={secteur}
                onChange={(e) => setsecteur(e.target.value)}
              >
                <option value="">Choisir un secteur</option>
                {sectors.map((s) => (
                  <option key={s._id} value={s._id}>
                    {s.libelle}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="create-site-position">
            {position ? (
              <span className="create-site-position-ok">
                <MapPin size={16} />
                Position choisie : {position.lat.toFixed(5)},{" "}
                {position.lng.toFixed(5)}
              </span>
            ) : (
              <span className="create-site-position-wait">
                <MapPin size={16} />
                Cliquez sur la carte pour choisir la position du site.
              </span>
            )}
          </div>
        </div>

        <div className="create-site-map-field">
          <label>Position sur la carte</label>
          <div className="create-site-map">
            <LocationPicker position={position} setPosition={setPosition} />
          </div>
        </div>

        <div className="create-site-actions">
          <button
            className="create-site-cancel"
            type="button"
            onClick={() => navigate("/client/sites")}
          >
            <X size={18} />
            Annuler
          </button>
          <button
            className="create-site-submit"
            type="submit"
            disabled={saving}
          >
            <Plus size={19} />
            {saving ? "Enregistrement..." : "Créer le site"}
          </button>
        </div>
      </form>
    </main>
  );
}
