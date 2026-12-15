import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { BriefcaseBusiness, LogOut, MapPin, Search, Wrench } from "lucide-react";
import "./css/TechnicianLayout.css";

const LINKS = [
  {
    to: "/technician",
    label: "Disponibilité et position",
    end: true,
    icon: MapPin,
  },
  { to: "/technician/recherche", label: "Rechercher", icon: Search },
  {
    to: "/technician/missions",
    label: "Mes missions",
    icon: BriefcaseBusiness,
  },
];

export default function TechnicianLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    navigate("/login");
  }

  return (
    <div className="technician-layout">
      <header className="technician-navbar">
        <div className="technician-brand">
          <span className="technician-brand-icon">
            <Wrench size={21} />
          </span>
          <span className="technician-brand-text">
            <strong>GeoFix</strong>
            <small>Espace technicien</small>
          </span>
        </div>

        <nav className="technician-nav" aria-label="Navigation technicien">
          {LINKS.map((link) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `technician-link${isActive ? " technician-link--active" : ""}`
                }
              >
                <Icon size={17} />
                {link.label}
              </NavLink>
            );
          })}

          <button
            className="technician-logout"
            type="button"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Se déconnecter
          </button>
        </nav>
      </header>

      <main className="technician-main">
        <Outlet />
      </main>
    </div>
  );
}
