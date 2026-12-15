// src/pages/client/CreateInterventionPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, Layers, MapPin, Send, Type, Wrench, X } from "lucide-react";
import * as interventionService from "../../services/interventionService";
import * as siteService from "../../services/siteService";
import * as sectorService from "../../services/sectorService";
import "./css/CreateInterventionPage.css";

export default function CreateInterventionPage() {
  const navigate = useNavigate();

  // les champs du formulaire
  const [titre, setTitre] = useState("");
  const [description, setDescription] = useState("");
  const [site, setSite] = useState("");
  const [secteur, setSecteur] = useState("");

  // les listes pour les selects
  const [sites, setSites] = useState([]);
  const [secteurs, setSecteurs] = useState([]);

  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  // jib les sites w les secteurs mra wa7da
  useEffect(() => {
    siteService.getSites().then(setSites).catch(() => {});
    sectorService.getSectors().then(setSecteurs).catch(() => {});
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!titre.trim()) return setError("Le titre est obligatoire");
    if (!site) return setError("Veuillez choisir un site");
    if (!secteur) return setError("Veuillez choisir un secteur");

    try {
      setSaving(true);
      await interventionService.createIntervention({
        titre,
        description,
        site,
        secteur,
      });
      navigate("/client/interventions");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Erreur lors de l'envoi de la demande"
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="signaler-page">
      <header className="signaler-header">
        <span className="signaler-eyebrow">GeoFix · Espace client</span>
        <h1 className="signaler-title">Signaler une panne</h1>
        <p className="signaler-subtitle">
          Décrivez le problème, choisissez le site concerné et envoyez votre
          demande d'intervention.
        </p>
      </header>

      <section className="signaler-card">
        <h2 className="signaler-section-title">
          <span className="signaler-section-icon">
            <Wrench size={22} />
          </span>
          Informations de la panne
        </h2>

        {error && (
          <p className="signaler-error" role="alert">
            {error}
          </p>
        )}

        <form className="signaler-form" onSubmit={handleSubmit}>
          <div className="signaler-field signaler-field--full">
            <label className="signaler-label" htmlFor="titre">
              <span className="signaler-label-icon">
                <Type size={16} />
              </span>
              Titre <span className="signaler-required">*</span>
            </label>
            <input
              className="signaler-input"
              id="titre"
              type="text"
              value={titre}
              onChange={(e) => setTitre(e.target.value)}
              placeholder="Ex : Fuite d'eau"
            />
          </div>

          <div className="signaler-field signaler-field--full">
            <label className="signaler-label" htmlFor="description">
              <span className="signaler-label-icon">
                <FileText size={16} />
              </span>
              Description
            </label>
            <textarea
              className="signaler-textarea"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Décrivez la panne"
            />
          </div>

          <div className="signaler-field">
            <label className="signaler-label" htmlFor="site">
              <span className="signaler-label-icon">
                <MapPin size={16} />
              </span>
              Site <span className="signaler-required">*</span>
            </label>
            <select
              className="signaler-select"
              id="site"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              <option value="">🌸 Choisir un site</option>
              {sites.map((s) => (
                <option key={s._id} value={s._id}>
                  🌸 {s.nom}
                </option>
              ))}
            </select>
          </div>

          <div className="signaler-field">
            <label className="signaler-label" htmlFor="secteur">
              <span className="signaler-label-icon">
                <Layers size={16} />
              </span>
              Secteur <span className="signaler-required">*</span>
            </label>
            <select
              className="signaler-select"
              id="secteur"
              value={secteur}
              onChange={(e) => setSecteur(e.target.value)}
            >
              <option value="">🌼 Choisir un secteur</option>
              {secteurs.map((s) => (
                <option key={s._id} value={s._id}>
                  🌼 {s.libelle}
                </option>
              ))}
            </select>
          </div>

          <div className="signaler-actions">
            <button
              className="signaler-cancel-btn"
              type="button"
              onClick={() => navigate("/client/interventions")}
            >
              <X size={17} />
              Annuler
            </button>
            <button
              className="signaler-submit-btn"
              type="submit"
              disabled={saving}
            >
              <Send size={17} />
              {saving ? "Envoi..." : "Envoyer"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
