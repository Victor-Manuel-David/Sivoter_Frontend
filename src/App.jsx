import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import AppNavbar from "./components/AppNavbar";
import HomePage from "./pages/HomePage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import MesasPage from "./pages/MesasPage";
import CandidatosPage from "./pages/CandidatosPage";
import JuradoPage from "./pages/JuradoPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import { ROLES } from "./auth/roles";

export default function App() {
  return (
    <>
      <AppNavbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/unauthorized" element={<UnauthorizedPage />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/mesas"
          element={
            <RoleRoute allowedRoles={[ROLES.ADMIN]}>
              <MesasPage />
            </RoleRoute>
          }
        />

        <Route
          path="/candidatos"
          element={
            <RoleRoute allowedRoles={[ROLES.ADMIN]}>
              <CandidatosPage />
            </RoleRoute>
          }
        />

        <Route
          path="/jurado"
          element={
            <RoleRoute allowedRoles={[ROLES.JURADO]}>
              <JuradoPage />
            </RoleRoute>
          }
        />
      </Routes>
    </>
  );
}