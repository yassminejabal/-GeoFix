import { useEffect, useState } from "react";
import { BarChart3, CalendarDays, CheckCircle2, Layers, Wrench } from "lucide-react";
import * as statisticsService from "../../services/statisticsService";
import "./css/StatisticsPage.css";

export default function StatisticsPage() {
  const [from, setFrom] = useState("2026-01-01");
  const [to, setTo] = useState("2026-12-31");

  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!from || !to || from > to) {
      setStats([]);
      setLoading(false);
      setError("La date de début doit précéder la date de fin");
      return;
    }

    setLoading(true);
    setError("");

    statisticsService
      .getSectorStatistics(from, to)
      .then((data) => setStats(data))
      .catch((err) => {
        console.log("STATS ERROR:", err.response?.status, err.response?.data, err.message);
        setError(
          err.response?.data?.message ||
          "Erreur lors du chargement des statistiques"
        );
      })
      .finally(() => setLoading(false));
  }, [from, to]);

  const totalInterventions = stats.reduce((sum, s) => sum + s.total, 0);
  const totalTerminees = stats.reduce((sum, s) => sum + s.terminees, 0);

  return (
    <main className="stats-page">
      <header className="stats-header">
        <span className="stats-eyebrow">GeoFix · Espace client</span>
        <h1 className="stats-title">Statistiques par secteur</h1>
        <p className="stats-subtitle">
          Suivez vos interventions par secteur sur la période de votre choix.
        </p>
      </header>

      <section className="stats-card">
        <div className="stats-filters">
          <div className="stats-field">
            <label className="stats-label" htmlFor="from">
              <span className="stats-label-icon">
                <CalendarDays size={16} />
              </span>
              Du
            </label>
            <input
              className="stats-date"
              id="from"
              type="date"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
          </div>

          <div className="stats-field">
            <label className="stats-label" htmlFor="to">
              <span className="stats-label-icon">
                <CalendarDays size={16} />
              </span>
              Au
            </label>
            <input
              className="stats-date"
              id="to"
              type="date"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
          </div>
        </div>

        {loading && (
          <div className="stats-state">
            <span className="stats-spinner" aria-hidden="true" />
            <p>Chargement...</p>
          </div>
        )}
        {error && (
          <p className="stats-error" role="alert">
            {error}
          </p>
        )}
        {!loading && !error && stats.length === 0 && (
          <div className="stats-empty">
            <span className="stats-empty-icon">
              <BarChart3 size={32} />
            </span>
            <p>Aucune intervention sur cette période</p>
          </div>
        )}

        {!loading && !error && stats.length > 0 && (
          <>
            <div className="stats-summary">
              <div className="stats-summary-card">
                <span className="stats-summary-label">
                  <Wrench size={18} /> Total des interventions
                </span>
                <div className="stats-summary-value">{totalInterventions}</div>
              </div>
              <div className="stats-summary-card stats-summary-card--done">
                <span className="stats-summary-label">
                  <CheckCircle2 size={18} /> Interventions terminées
                </span>
                <div className="stats-summary-value">{totalTerminees}</div>
              </div>
            </div>

            <div className="stats-table-wrap">
              <table className="stats-table">
                <thead>
                  <tr>
                    <th>Secteur</th>
                    <th>Total</th>
                    <th>Terminées</th>
                    <th>Délai moyen de résolution</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.map((s) => (
                    <tr key={s.secteurId}>
                      <td>
                        <span className="stats-sector">
                          <span className="stats-sector-icon">
                            <Layers size={17} />
                          </span>
                          {s.secteur}
                          {s.actif === false && (
                            <span className="stats-inactive">inactif</span>
                          )}
                        </span>
                      </td>
                      <td>
                        <span className="stats-badge">{s.total}</span>
                      </td>
                      <td>
                        <span className="stats-badge stats-badge--done">
                          {s.terminees}
                        </span>
                      </td>
                      <td>
                        {s.dureeMoyenneMinutes === null ||
                        s.dureeMoyenneMinutes === undefined
                          ? "Non renseigné"
                          : `${s.dureeMoyenneMinutes} min`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </main>
  );
}