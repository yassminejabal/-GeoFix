import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../pages/Landing";
import Login from "../pages/auth/Login";
import CreateSitePage from "../pages/client/CreateSitePage";
import InterventionDetailsPage from "../pages/client/InterventionDetailsPage";
import InterventionsPage from "../pages/client/InterventionsPage";
import CreateInterventionPage from "../pages/client/CreateInterventionPage";
import SiteDetailsPage from "../pages/client/SiteDetailsPage";
import SitesPage from "../pages/client/SitesPage";
import StatisticsPage from "../pages/client/StatisticsPage";
import TechnicianLayout from "../components/layout/TechnicianLayout";
import MyLocationPage from "../pages/technician/MyLocationPage";
import NearbyInterventionsPage from "../pages/technician/NearbyInterventionsPage";
import MyMissionsPage from "../pages/technician/MyMissionsPage";
import MissionDetailsPage from "../pages/technician/MissionDetailsPage";

import DashboardLayout from "../components/layout/DashboardLayout";
import RequireRole from "./RequireRole";
import EditSitePage from "../pages/client/EditSitePage";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      <Route element={<RequireRole role="client" />}>
        <Route path="/client" element={<DashboardLayout />}>
          <Route index element={<Navigate to="sites" replace />} />
          <Route path="sites" element={<SitesPage />} />
          <Route path="sites/new" element={<CreateSitePage />} />
         <Route path="sites/:id/edit" element={<EditSitePage />} />
          <Route path="sites/:id" element={<SiteDetailsPage />} />
          <Route path="interventions" element={<InterventionsPage />} />
          <Route path="interventions/new" element={<CreateInterventionPage />} />
          <Route path="interventions/:id" element={<InterventionDetailsPage />} />
          <Route path="stats" element={<StatisticsPage />} />
        </Route>
      </Route>


      <Route element={<RequireRole role="technicien" />}>
        <Route path="/technician" element={<TechnicianLayout />}>
          <Route index element={<MyLocationPage />} />
          <Route path="recherche" element={<NearbyInterventionsPage />} />
          <Route path="missions" element={<MyMissionsPage />} />
          <Route path="missions/:id" element={<MissionDetailsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}