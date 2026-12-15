import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Pencil, Plus } from "lucide-react";
import * as siteService from "../../services/siteService";
import "./css/SitesPage.css";

export default function SitesPage() {
  const [sites, setSites] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchSites() {
      try {
        const data = await siteService.getSites();
        setSites(data);
        setError("");
      } catch (err) {
        setError("Erreur lors de la récupération des sites");
      } finally {
        setLoading(false);
      }
    }

    fetchSites();
  }, []);

  if (loading) {
    return (
      <main className="sites-page">
        <div className="sites-state">
          <span className="sites-spinner" aria-hidden="true" />
          <p>Chargement de vos sites…</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="sites-page">
        <div className="sites-state sites-state--error">
          <p>{error}</p>
        </div>
      </main>
    );
  }

  return (
    <main className="sites-page">
      <header className="sites-header">
        <div className="sites-header-text">
          <span className="sites-eyebrow">GeoFix · Espace client</span>
          <h1 className="sites-title">Mes sites</h1>
          <p className="sites-subtitle">
            Retrouvez et gérez les sites de vos interventions techniques.
          </p>
          <span className="sites-count">
            <MapPin size={15} />
            {sites.length} site{sites.length > 1 ? "s" : ""} au total
          </span>
        </div>

        <button
          className="sites-create-btn"
          type="button"
          onClick={() => navigate("/client/sites/new")}
        >
          <Plus size={19} />
          Créer un site
        </button>
      </header>

      {sites.length === 0 ? (
        <section className="sites-empty">
          <span className="sites-empty-icon">
            <MapPin size={34} />
          </span>
          <h2>Aucun site trouvé</h2>
          <p>
            Vous n’avez pas encore de site. Créez votre premier site pour
            commencer à suivre vos interventions.
          </p>
          <button
            className="sites-create-btn"
            type="button"
            onClick={() => navigate("/client/sites/new")}
          >
            <Plus size={19} />
            Créer un site
          </button>
        </section>
      ) : (
        <section className="sites-grid">
          {sites.map((site) => (
            <article className="site-card" key={site._id}>
              <span className="site-card-icon">
                <MapPin size={24} />
              </span>
              <h3 className="site-card-name">{site.nom}</h3>
              <p className="site-card-address">{site.adresse}</p>
              <div className="site-card-footer">
                <span className="site-card-badge">GeoFix · Site client</span>
                <button
                  className="site-edit-btn"
                  type="button"
                  onClick={() => navigate(`/client/sites/${site._id}/edit`)}
                >
                  <Pencil size={15} />
                  Modifier
                </button>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
