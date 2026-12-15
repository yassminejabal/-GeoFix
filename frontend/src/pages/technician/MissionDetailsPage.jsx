import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  History,
  Layers,
  MapPin,
  MessageSquareText,
  Play,
  Send,
} from "lucide-react";
import * as interventionService from "../../services/interventionService";
import "./css/MissionDetailsPage.css";

const STATUTS = {
  a_prendre_en_charge: "À prendre en charge",
  affectee: "Affectée",
  en_cours: "En cours",
  terminee: "Terminée",
};

export default function MissionDetailsPage() {
  const { id } = useParams();

  const [mission, setMission] = useState(null);
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    interventionService
      .getIntervention(id)
      .then((data) => setMission(data))
      .catch((err) =>
        setError(err.response?.data?.message || "Erreur lors du chargement de la mission")
      )
      .finally(() => setLoading(false));
  }, [id]);

  async function handleChangeStatus(newStatus) {
    setError("");
    try {
      setSaving(true);
      await interventionService.updateInterventionStatus(id, newStatus);
      const fresh = await interventionService.getIntervention(id);
      setMission(fresh);
    } catch (err) {
  console.log("STATUT ERROR:", err.response?.status, err.response?.data, err.message);
  setError(err.response?.data?.message || "Changement de statut impossible");
} finally {
      setSaving(false);
    }
  }

  async function handleAddNote(e) {
    e.preventDefault();
    setError("");

    if (!note.trim()) {
      setError("La note ne peut pas être vide");
      return;
    }

    try {
      setSaving(true);
      await interventionService.addInterventionNote(id, note);
      const fresh = await interventionService.getIntervention(id);
      setMission(fresh);
      setNote("");
    } catch (err) {
      setError(err.response?.data?.message || "Impossible d'ajouter la note");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="mission-page">
        <div className="mission-state">
          <span className="mission-spinner" aria-hidden="true" />
          <p>Chargement...</p>
        </div>
      </main>
    );
  }
  if (!mission) {
    return (
      <main className="mission-page">
        <div className="mission-state mission-state-error" role="alert">
          {error || "Mission introuvable"}
        </div>
      </main>
    );
  }

  const isClosed = mission.statut === "terminee";

  return (
    <main className="mission-page">
      <header className="mission-header">
        <Link className="mission-back" to="/technician/missions">
          <ArrowLeft size={17} /> Retour
        </Link>
        <span className="mission-eyebrow">GeoFix · Détail de la mission</span>
        <h1 className="mission-title">{mission.titre}</h1>
        <span className={`mission-status mission-status--${mission.statut}`}>
          {STATUTS[mission.statut] ?? mission.statut}
        </span>
      </header>

      <section className="mission-card">
        {error && (
          <p className="mission-error" role="alert">
            {error}
          </p>
        )}

        {mission.description && (
          <p className="mission-description">{mission.description}</p>
        )}

        <div className="mission-info-grid">
          <div className="mission-info">
            <span className="mission-info-label">
              <span className="mission-info-icon">
                <MapPin size={17} />
              </span>
              Site
            </span>
            <div className="mission-info-value">{mission.site?.nom ?? "-"}</div>
          </div>
          <div className="mission-info">
            <span className="mission-info-label">
              <span className="mission-info-icon">
                <Layers size={17} />
              </span>
              Secteur
            </span>
            <div className="mission-info-value">
              {mission.secteur?.libelle ?? "-"}
            </div>
          </div>
        </div>
        {mission.statut === "affectee" && (
          <button
            className="mission-action mission-action--start"
            type="button"
            onClick={() => handleChangeStatus("en_cours")}
            disabled={saving}
          >
            <Play size={18} /> Démarrer
          </button>
        )}
        {mission.statut === "en_cours" && (
          <button
            className="mission-action mission-action--finish"
            type="button"
            onClick={() => handleChangeStatus("terminee")}
            disabled={saving}
          >
            <CheckCircle2 size={18} /> Terminer
          </button>
        )}

        <div className="mission-columns">
          <div className="mission-panel">
            <h2 className="mission-section-title">
              <span className="mission-section-icon">
                <History size={19} />
              </span>
              Historique
            </h2>
            {(mission.historique ?? []).length === 0 && (
              <p className="mission-empty">Aucun historique</p>
            )}
            <ul className="mission-timeline">
              {(mission.historique ?? []).map((h, index) => (
                <li key={index}>
                  <span className="mission-timeline-dot" aria-hidden="true" />
                  <div className="mission-timeline-status">
                    {STATUTS[h.statut] ?? h.statut}
                  </div>
                  <div className="mission-timeline-date">
                    {new Date(h.date).toLocaleString("fr-FR")}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="mission-panel">
            <h2 className="mission-section-title">
              <span className="mission-section-icon">
                <MessageSquareText size={19} />
              </span>
              Notes
            </h2>
            {(mission.notes ?? []).length === 0 && (
              <p className="mission-empty">Aucune note</p>
            )}
            <ul className="mission-notes">
              {(mission.notes ?? []).map((n, index) => (
                <li className="mission-note" key={index}>
                  <div className="mission-note-text">{n.texte}</div>
                  <div className="mission-note-date">
                    {new Date(n.date).toLocaleString("fr-FR")}
                  </div>
                </li>
              ))}
            </ul>

            {!isClosed && (
              <form className="mission-note-form" onSubmit={handleAddNote}>
                <textarea
                  className="mission-textarea"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  maxLength={1000}
                  placeholder="Ajouter une note"
                />
                <div className="mission-note-footer">
                  <span className="mission-note-count">
                    {note.length} / 1000 caractères
                  </span>
                  <button
                    className="mission-add-note"
                    type="submit"
                    disabled={saving}
                  >
                    <Send size={17} /> Ajouter
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
