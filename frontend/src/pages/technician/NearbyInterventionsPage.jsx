import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Hand,
  Layers,
  MapPin,
  Navigation,
  Radar,
  Search,
  Wrench,
} from "lucide-react";
import * as technicianService from "../../services/technicianService";
import * as interventionService from "../../services/interventionService";
import "./css/NearbyInterventionsPage.css";

export default function NearbyInterventionsPage() {
  const navigate = useNavigate();

  const [radius, setRadius] = useState(10);
  const [results, setResults] = useState([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [takingId, setTakingId] = useState(null);

  async function handleSearch(e) {
    e.preventDefault();
    setError("");

    if (radius < 0.1 || radius > 50) {
      setError("Le rayon doit être entre 0,1 et 50 km");
      return;
    }

    try {
      setLoading(true);
      const data = await technicianService.getNearbyInterventions(radius);
      setResults(data);
      setSearched(true);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la recherche");
    } finally {
      setLoading(false);
    }
  }

  async function handleTake(id) {
    setError("");
    try {
      setTakingId(id);
      await interventionService.takeIntervention(id, radius);
      navigate("/technician/missions");
    } catch (err) {
      setError(err.response?.data?.message || "Impossible de prendre en charge");
    } finally {
      setTakingId(null);
    }
  }

  return (
    <main className="nearby-page">
      <header className="nearby-header">
        <span className="nearby-eyebrow">GeoFix · Espace technicien</span>
        <h1 className="nearby-title">Interventions à proximité</h1>
        <p className="nearby-subtitle">
          Choisissez un rayon de recherche et prenez en charge une intervention
          proche de votre position.
        </p>
      </header>

      <form className="nearby-search" onSubmit={handleSearch}>
        <div className="nearby-field">
          <label className="nearby-label" htmlFor="radius">
            <span className="nearby-label-icon">
              <Radar size={17} />
            </span>
            Rayon (km)
          </label>
          <input
            className="nearby-input"
            id="radius"
            type="number"
            step="0.1"
            min="0.1"
            max="50"
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
          />
          <span className="nearby-hint">Entre 0,1 et 50 km autour de vous</span>
        </div>
        <button className="nearby-search-btn" type="submit" disabled={loading}>
          <Search size={18} />
          {loading ? "Recherche..." : "Rechercher"}
        </button>
      </form>

      {error && (
        <p className="nearby-error" role="alert">
          {error}
        </p>
      )}
      {searched && !loading && results.length === 0 && (
        <div className="nearby-state">
          <span className="nearby-state-icon">
            <Radar size={32} />
          </span>
          <p>Aucune intervention dans ce rayon</p>
        </div>
      )}

      {results.length > 0 && (
        <>
          <p className="nearby-count">
            {results.length} intervention{results.length > 1 ? "s" : ""} à
            proximité
          </p>
          <section className="nearby-grid">
            {results.map((i) => (
              <article className="nearby-card" key={i._id}>
                <div className="nearby-card-photo">
                  <span className="nearby-distance">
                    <Navigation size={14} /> {i.distanceKm} km
                  </span>
                  <span className="nearby-card-icon">
                    <Wrench size={23} />
                  </span>
                </div>
                <div className="nearby-card-body">
                  <h3 className="nearby-card-title">{i.titre}</h3>
                  <div className="nearby-meta">
                    <span>
                      <MapPin size={17} /> Site : {i.siteNom ?? "-"}
                    </span>
                    <span>
                      <Layers size={17} /> Secteur : {i.secteur ?? "-"}
                    </span>
                  </div>
                  <button
                    className="nearby-take"
                    type="button"
                    onClick={() => handleTake(i._id)}
                    disabled={takingId === i._id}
                  >
                    <Hand size={18} />
                    {takingId === i._id ? "..." : "Prendre en charge"}
                  </button>
                </div>
              </article>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
