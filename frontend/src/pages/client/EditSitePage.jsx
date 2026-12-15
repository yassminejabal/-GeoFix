import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Layers, Lock, MapPin, Save } from "lucide-react";
import * as siteService from "../../services/siteService";
import * as sectorService from "../../services/sectorService";
import * as interventionService from "../../services/interventionService";
import LocationPicker from "../../components/maps/LocationPicker";
import "./css/SitesPage.css";

export default function EditSitePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [site, setSite] = useState(null);
  const [sectors, setSectors] = useState([]);
  const [hasIntervention, setHasIntervention] = useState(true);
  const [form, setForm] = useState({ nom: "", adresse: "", secteur: "" });
  const [position, setPosition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSite() {
      try {
const [sites, sectorsData, interventions] = await Promise.all([siteService.getSites(),sectorService.getSectors(),interventionService.getInterventions(),
        ]);
        const currentSite = sites.find((s) => String(s._id) === String(id));
        if (!currentSite) {
          setError("Site introuvable");
          return;
        }
        setSite(currentSite);
        setSectors(sectorsData);
        const siteHasIntervention =
          currentSite.hasIntervention === true ||
          Number(currentSite.interventionsCount ?? currentSite.nombreInterventions ?? 0) > 0 ||
          (Array.isArray(currentSite.interventions) && currentSite.interventions.length > 0) ||
          interventions.some((i) => {
            const interventionSiteId =
              i.site?._id ?? i.siteId ?? i.site_id ?? i.site;
            return (
              String(interventionSiteId) === String(id) ||
              (i.site?.nom && i.site.nom === currentSite.nom)
            );
          });
        setHasIntervention(siteHasIntervention);
        setForm({
          nom: currentSite.nom ?? "",
          adresse: currentSite.adresse ?? "",
          secteur: currentSite.secteur?._id ?? currentSite.secteur ?? "",
        });
        const coordinates = currentSite.location?.coordinates;
        setPosition(
          Array.isArray(coordinates)
            ? { lng: coordinates[0], lat: coordinates[1] }
            : null
        );
      } catch (err) {
        setError(
          err.response?.data?.message || "Erreur lors du chargement du site"
        );
      } finally {
        setLoading(false);
      }
    }
    loadSite();
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (!form.nom.trim()) {
      setError("Le nom du site est obligatoire");
      return;
    }
    if (!hasIntervention && !form.secteur) {
      setError("Veuillez choisir un secteur");
      return;
    }
    if (!hasIntervention && !position) {
      setError("Veuillez choisir une position sur la carte");
      return;
    }

    const updates = { nom: form.nom.trim(), adresse: form.adresse.trim() };
    if (!hasIntervention) {
      updates.secteur = form.secteur;
      updates.longitude = position.lng;
      updates.latitude = position.lat;
    }

    try {
      setSaving(true);
      await siteService.updateSite(id, updates);
      navigate("/client/sites");
    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors de la modification du site"
      );
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="sites-page">
        <div className="sites-state">
          <span className="sites-spinner" aria-hidden="true" />
          <p>Chargement du site…</p>
        </div>
      </main>
    );
  }

  return (
    <main className="site-edit-page">
      <div className="site-edit-page-inner">
        <button
          className="site-edit-back"
          type="button"
          onClick={() => navigate("/client/sites")}
        >
          <ArrowLeft size={18} /> Retour à mes sites
        </button>

        <form className="site-edit-modal" onSubmit={handleSubmit}>
          <div className="site-edit-header">
            <div>
              <span className="site-edit-eyebrow">GeoFix · Modifier le site</span>
              <h2>{site?.nom ?? "Modifier le site"}</h2>
            </div>
          </div>

          {error && (
            <p className="site-edit-error" role="alert">
              {error}
            </p>
          )}

          {hasIntervention && (
            <p className="site-edit-locked">
              <Lock size={18} />        
              Ce site a déjà une intervention : la position et le secteur ne
              peuvent plus être modifiés. Vous pouvez modifier le nom et
              l’adresse.
            </p>
          )}

          <div className="site-edit-grid">
            <div className="site-edit-fields">
              <label className="site-edit-label" htmlFor="edit-nom">
                Nom du site *
              </label>
              <input
                className="site-edit-input"
                id="edit-nom"
                type="text"
                value={form.nom}
                onChange={(e) =>
                  setForm((current) => ({ ...current, nom: e.target.value }))
                }
              />

              <label className="site-edit-label" htmlFor="edit-adresse">
                Adresse
              </label>
              <input
                className="site-edit-input"
                id="edit-adresse"
                type="text"
                value={form.adresse}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    adresse: e.target.value,
                  }))
                }
              />

              <label className="site-edit-label" htmlFor="edit-secteur">
                <Layers size={16} /> Secteur {!hasIntervention && "*"}
              </label>
              <select
                className="site-edit-select"
                id="edit-secteur"
                value={form.secteur}
                disabled={hasIntervention}
                onChange={(e) =>
                  setForm((current) => ({
                    ...current,
                    secteur: e.target.value,
                  }))
                }
              >
                <option value="">Choisir un secteur</option>
                {sectors.map((secteur) => (
                  <option key={secteur._id} value={secteur._id}>
                    {secteur.libelle}
                  </option>
                ))}
              </select>
            </div>

            {!hasIntervention && (
              <div>
                <span className="site-edit-label">
                  <MapPin size={16} /> Position sur la carte *
                </span>
                <div className="site-edit-map">
                  <LocationPicker position={position} setPosition={setPosition} />
                </div>
                <p className="site-edit-coordinates">
                  {position
                    ? `Position choisie : ${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}`
                    : "Cliquez sur la carte pour choisir la position du site."}
                </p>
              </div>
            )}
          </div>

          <div className="site-edit-actions">
            <button
              className="site-edit-cancel"
              type="button"
              onClick={() => navigate("/client/sites")}
              disabled={saving}
            >
              Annuler
            </button>
            <button className="site-edit-save" type="submit" disabled={saving || !site}>
              <Save size={18} />
              {saving ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}