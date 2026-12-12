import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "../pages/auth/Login";
import Home from "../pages/Landing";

function Landing({ expectedRole, title }) {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  useEffect(() => {
    const raw = sessionStorage.getItem("user") || localStorage.getItem("user");
    const token = sessionStorage.getItem("token") || localStorage.getItem("token");
    if (!raw || !token) {
      navigate("/login", { replace: true });
      return;
    }

    try {
      const currentUser = JSON.parse(raw);
      if (currentUser.role !== expectedRole) {
        navigate(currentUser.role === "technicien" ? "/technician" : "/client", { replace: true });
        return;
      }
      setUser(currentUser);
    } catch {
      sessionStorage.clear();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      navigate("/login", { replace: true });
    }
  }, [expectedRole, navigate]);

  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  return user ? (
    <main style={{ maxWidth: 900, margin: "10vh auto", padding: 32, fontFamily: "system-ui" }}>
      <h1>GeoAssist</h1>
      <h2>{title}</h2>
      <p>Bienvenue {user.nom}. La connexion fonctionne ; les pages des services restent à développer.</p>
      <button onClick={logout}>Se déconnecter</button>
    </main>
  ) : null;
}

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/client" element={<Landing expectedRole="client" title="Espace client" />} />
      <Route path="/technician" element={<Landing expectedRole="technicien" title="Espace technicien" />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
