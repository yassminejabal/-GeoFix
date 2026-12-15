import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, BriefcaseBusiness, Layers, MapPin } from "lucide-react";
import * as interventionService from "../../services/interventionService";
import "./css/MyMissionsPage.css";

const STATUTS = {
  a_prendre_en_charge: "À prendre en charge",
  affectee: "Affectée",
  en_cours: "En cours",
  terminee: "Terminée",
};

export default function MyMissionsPage() {
  const [missions, setMissions] = useState([]);
  const [statut, setStatut] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    interventionService
      .getInterventions()
      .then((data) => setMissions(data))
      .catch((err) =>
        setError(err.response?.data?.message || "Erreur lors du chargement des missions")
      )
      .finally(() => setLoading(false));
  }, []);

  const filtered = missions.filter((m) => statut === "" || m.statut === statut);

  return (
    <main className="missions-page">
      <header className="missions-header">
        <span className="missions-eyebrow">GeoFix · Espace technicien</span>
        <h1 className="missions-title">Mes missions</h1>
        <p className="missions-subtitle">
          Retrouvez toutes les interventions qui vous ont été confiées et
          suivez leur avancement.
        </p>
        <span className="missions-count">
          {filtered.length} mission{filtered.length > 1 ? "s" : ""}
        </span>
      </header>

      <section className="missions-toolbar">
        <span className="missions-filter-label">Filtrer par statut</span>
        <select
          className="missions-select"
          aria-label="Statut"
          value={statut}
          onChange={(e) => setStatut(e.target.value)}
        >
          <option value="">Tous les statuts</option>
          {Object.entries(STATUTS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </section>

      {loading && (
        <div className="missions-state">
          <span className="missions-spinner" aria-hidden="true" />
          <p>Chargement...</p>
        </div>
      )}
      {error && (
        <div className="missions-state missions-error" role="alert">
          {error}
        </div>
      )}
      {!loading && !error && filtered.length === 0 && (
        <div className="missions-state">
          <span className="missions-state-icon">
            <BriefcaseBusiness size={32} />
          </span>
          <p>Aucune mission trouvée</p>
        </div>
      )}

      {!loading && !error && filtered.length > 0 && (
        <section className="missions-grid">
          {filtered.map((m) => (
            <article className="mission-card" key={m._id}>
              <div className="mission-card-photo">
                <span className="mission-card-icon">
                  <BriefcaseBusiness size={23} />
                </span>
              </div>
              <div className="mission-card-body">
                <h3 className="mission-card-title">{m.titre}</h3>
                <span className={`mission-status mission-status--${m.statut}`}>
                  {STATUTS[m.statut] ?? m.statut}
                </span>
                <div className="mission-meta">
                  <span>
                    <MapPin size={17} /> Site : {m.site?.nom ?? "-"}
                  </span>
                  <span>
                    <Layers size={17} /> Secteur : {m.secteur?.libelle ?? "-"}
                  </span>
                </div>
                <Link
                  className="mission-detail"
                  to={`/technician/missions/${m._id}`}
                >
                  Voir le détail <ArrowRight size={17} />
                </Link>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
