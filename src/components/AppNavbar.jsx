import { Link, NavLink } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { hasRole, ROLES } from "../auth/roles";
import "../styles/AppNavbar.css";

export default function AppNavbar() {
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth0();

  const isAdmin = hasRole(user, ROLES.ADMIN);
  const isJurado = hasRole(user, ROLES.JURADO);

  return (
    <header className="app-navbar">
      <div className="app-navbar-brand">
        <Link to="/">SIVOTER</Link>
      </div>

      <nav className="app-navbar-links">
        <NavLink to="/">Inicio</NavLink>

        {isAuthenticated && <NavLink to="/dashboard">Dashboard</NavLink>}
        {isAuthenticated && <NavLink to="/profile">Perfil</NavLink>}

        {isAdmin && (
          <>
            <NavLink to="/candidatos">Candidatos</NavLink>
            <NavLink to="/mesas">Mesas</NavLink>
          </>
        )}

        {isJurado && <NavLink to="/jurado">Jurado</NavLink>}
      </nav>

      <div className="app-navbar-actions">
        {!isAuthenticated ? (
          <button
            onClick={() =>
              loginWithRedirect({
                appState: { returnTo: "/dashboard" },
              })
            }
          >
            Iniciar sesión
          </button>
        ) : (
          <>
            <span className="app-navbar-user">
              {user?.name || "Usuario"}
            </span>
            <button
              onClick={() =>
                logout({
                  logoutParams: {
                    returnTo: window.location.origin,
                  },
                })
              }
            >
              Cerrar sesión
            </button>
          </>
        )}
      </div>
    </header>
  );
}