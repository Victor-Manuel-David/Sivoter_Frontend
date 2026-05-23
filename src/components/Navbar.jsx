import { Link } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";

export default function Navbar() {
  const { loginWithRedirect, logout, isAuthenticated, user, isLoading } = useAuth0();

  return (
    <nav style={{ display: "flex", gap: "12px", padding: "16px", borderBottom: "1px solid #ccc" }}>
      <Link to="/">Inicio</Link>
      <Link to="/dashboard">Dashboard</Link>
      <Link to="/profile">Perfil</Link>

      <div style={{ marginLeft: "auto" }}>
        {isLoading ? (
          <span>Cargando...</span>
        ) : !isAuthenticated ? (
          <button onClick={() => loginWithRedirect()}>Iniciar sesión</button>
        ) : (
          <>
            <span style={{ marginRight: "10px" }}>
              Hola, {user?.name}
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
    </nav>
  );
}