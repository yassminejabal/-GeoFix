import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, CalendarDays, Layers, MapPin, Wrench } from "lucide-react";
import * as interventionService from "../../services/interventionService";
import "./css/InterventionDetailsPage.css";


const STATUTS = {
  a_prendre_en_charge: "À prendre en charge",
  affectee: "Affectée",
  en_cours: "En cours",
  terminee: "Terminée",
};
export default function InterventionDetailsPage() {
  const { id } = useParams();

  const [intervention, setIntervention] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    interventionService
      .getIntervention(id)
      .then((data) => setIntervention(data))
      .catch((err) =>
        setError(
          err.response?.data?.message ||
            "Erreur lors du chargement de l'intervention"
        )
      )
      .finally(() => setLoading(false));
  }, [id]);

  if (loading)
    return (
      <main className="intervention-details-page">
        <div className="intervention-details-state">
          <span className="intervention-details-spinner" aria-hidden="true" />
          <p>Chargement...</p>
        </div>
      </main>
    );

  if (error)
    return (
      <main className="intervention-details-page">
        <div className="intervention-details-state intervention-details-state--error">
          <p role="alert">{error}</p>
          <Link className="intervention-details-back" to="/client/interventions">
            <ArrowLeft size={17} /> Retour
          </Link>
        </div>
      </main>
    );

  if (!intervention)
    return (
      <main className="intervention-details-page">
        <div className="intervention-details-state">
          <p>Intervention introuvable</p>
          <Link className="intervention-details-back" to="/client/interventions">
            <ArrowLeft size={17} /> Retour
          </Link>
        </div>
      </main>
    );

  return (
    <main className="intervention-details-page">
      <header className="intervention-details-header">
        <Link className="intervention-details-back" to="/client/interventions">
          <ArrowLeft size={17} /> Retour
        </Link>
        <span className="intervention-details-eyebrow">
          GeoFix · Espace client
        </span>
        <h1 className="intervention-details-title">{intervention.titre}</h1>
        <span
          className={`intervention-details-status intervention-details-status--${intervention.statut}`}
        >
          {STATUTS[intervention.statut] ?? intervention.statut}
        </span>
      </header>

      <section className="intervention-details-card">
        <div className="intervention-details-info">
          <span className="intervention-details-icon">
            <MapPin size={22} />
          </span>
          <div>
            <small>Site</small>
            <strong>{intervention.site?.nom ?? "-"}</strong>
          </div>
        </div>

        <div className="intervention-details-info">
          <span className="intervention-details-icon">
            <Layers size={22} />
          </span>
          <div>
            <small>Secteur</small>
            <strong>{intervention.secteur?.libelle ?? "-"}</strong>
          </div>
        </div>

        <div className="intervention-details-info">
          <span className="intervention-details-icon">
            <CalendarDays size={22} />
          </span>
          <div>
            <small>Créée le</small>
            <strong>
              {new Date(intervention.createdAt).toLocaleString("fr-FR")}
            </strong>
          </div>
        </div>

        <div className="intervention-details-info">
          <span className="intervention-details-icon">
            <Wrench size={22} />
          </span>
          <div>
            <small>Statut</small>
            <strong>
              {STATUTS[intervention.statut] ?? intervention.statut}
            </strong>
          </div>
        </div>
      </section>
    </main>
  );
}
