import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BarChart3, LogOut, MapPin, Wrench } from "lucide-react";
import { clearSession } from "../../utils/auth";
import "./css/DashboardLayout.css";

export default function DashboardLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate("/login", { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `dashboard-link${isActive ? " dashboard-link--active" : ""}`;
  return (
    <div className="dashboard-layout">
      <header className="dashboard-header">
        <div className="dashboard-brand">
          <span className="dashboard-brand-icon">
            <MapPin size={22} />
          </span>
          <span className="dashboard-brand-text">
            <strong>GeoFix</strong>
            <small>Espace client</small>
          </span>
        </div>

        <nav className="dashboard-nav" aria-label="Navigation client">
          <NavLink className={linkClass} to="/client/sites">
            <MapPin size={17} />
            Mes sites
          </NavLink>
          <NavLink className={linkClass} to="/client/interventions">
            <Wrench size={17} />
            Mes interventions
          </NavLink>
          <NavLink className={linkClass} to="/client/stats">
            <BarChart3 size={17} />
            Statistiques
          </NavLink>
          <button
            className="dashboard-logout"
            type="button"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Se déconnecter
          </button>
        </nav>
      </header>

      <main className="dashboard-content">
        <Outlet />
      </main>
    </div>
  );
}
