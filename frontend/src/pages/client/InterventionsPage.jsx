import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Layers, MapPin, Plus, RotateCcw, Wrench } from "lucide-react";
import * as interventionService from "../../services/interventionService";
import * as secteurService from "../../services/sectorService";
import "./css/InterventionsPage.css";

const STATUTS = {
  a_prendre_en_charge: "À prendre en charge",
  affectee: "Affectée",
  en_cours: "En cours",
  terminee: "Terminée",
};

export default function InterventionsPage() {
  const [interventions, setInterventions] = useState([]);
  const [secteurs, setSecteurs] = useState([]);
  const [filters, setFilters] = useState({ statut: "", secteur: "" });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 1. Jib les interventions MRA WA7DA
  useEffect(() => {
    interventionService
      .getInterventions()
      .then((data) => setInterventions(data))
      .catch((err) =>
        setError(
          err.response?.data?.message ||
            "Erreur lors du chargement des interventions"
        )
      )
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    secteurService
      .getSectors()
      .then((data) => setSecteurs(data))
      .catch(() => {});
  }, []);

  const filtered = interventions.filter((i) => {
    if (filters.statut && i.statut !== filters.statut) return false;
    if (filters.secteur && i.secteur?._id !== filters.secteur) return false;
    return true;
  });

  const handleChange = (e) =>
    setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));

  return (
    <main className="interventions-page">
      <header className="interventions-header">
        <div className="interventions-header-text">
          <span className="interventions-eyebrow">GeoFix · Espace client</span>
          <h1 className="interventions-title">Mes interventions</h1>
          <p className="interventions-subtitle">
            Signalez une panne et suivez vos interventions techniques.
          </p>
          <span className="interventions-count">
            <Wrench size={15} />
            {filtered.length} intervention{filtered.length > 1 ? "s" : ""} au total
          </span>
        </div>
        <Link className="interventions-create-btn" to="/client/interventions/new">
          <Plus size={19} />
          Signaler une panne
        </Link>
      </header>

      <div className="interventions-filters">
        <select
          className="interventions-filter-select"
          name="statut"
          value={filters.statut}
          onChange={handleChange}
        >
          <option value="">🌸 Tous les statuts</option>
          {Object.entries(STATUTS).map(([value, label]) => (
            <option key={value} value={value}>
              🌸 {label}
            </option>
          ))}
        </select>

        <select
          className="interventions-filter-select"
          name="secteur"
          value={filters.secteur}
          onChange={handleChange}
        >
          <option value="">🌼 Tous les secteurs</option>
          {secteurs.map((s) => (
            <option key={s._id} value={s._id}>
              🌼 {s.libelle}
            </option>
          ))}
        </select>

        <button
          className="interventions-reset-btn"
          type="button"
          onClick={() => setFilters({ statut: "", secteur: "" })}
        >
          <RotateCcw size={16} />
          Réinitialiser
        </button>
      </div>

      {loading && (
        <div className="interventions-state">
          <span className="interventions-spinner" aria-hidden="true" />
          <p>Chargement...</p>
        </div>
      )}
      {error && (
        <div className="interventions-state interventions-state--error">
          <p role="alert">{error}</p>
        </div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <section className="interventions-empty">
          <span className="interventions-empty-icon"><Wrench size={34} /></span>
          <h2>Aucune intervention trouvée</h2>
          <p>Essayez de changer les filtres ou signalez une nouvelle panne.</p>
        </section>
      )}
      {!loading && !error && filtered.length > 0 && (
        <section className="interventions-grid">
          {filtered.map((i) => (
            <article className="intervention-card" key={i._id}>
              <span className="intervention-card-icon"><Wrench size={24} /></span>
              <h3 className="intervention-card-name">{i.titre}</h3>
              <div className="intervention-card-meta">
                <span className={`intervention-status intervention-status--${i.statut}`}>
                  {STATUTS[i.statut] ?? i.statut}
                </span>
                <span><MapPin size={14} /> Site : {i.site?.nom ?? "-"}</span>
                <span><Layers size={14} /> Secteur : {i.secteur?.libelle ?? "-"}</span>
                <span>
                  <CalendarDays size={14} /> Créée le : {new Date(i.createdAt).toLocaleString("fr-FR")}
                </span>
              </div>
              <div className="intervention-card-footer">
                <span className="intervention-card-badge">GeoFix · Intervention</span>
                <Link className="intervention-edit-btn" to={`/client/interventions/${i._id}`}>
                  Voir le détail
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
