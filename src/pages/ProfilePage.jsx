import { useAuth0 } from "@auth0/auth0-react";
import "../styles/profile.css";

export default function ProfilePage() {
  const { user, isAuthenticated, isLoading } = useAuth0();

  if (isLoading) return <p className="profile-loading">Cargando usuario...</p>;
  if (!isAuthenticated) return <p className="profile-loading">No has iniciado sesión.</p>;

  return (
    <div className="profile-page">
      <header className="profile-header">
        <div>
          <p className="profile-badge">Perfil institucional</p>
          <h1>Información del usuario</h1>
          <p className="profile-subtitle">
            Datos obtenidos desde la autenticación segura de Auth0.
          </p>
        </div>
      </header>

      <section className="profile-card">
        <div className="profile-avatar-section">
          {user.picture ? (
            <img src={user.picture} alt="Perfil" className="profile-avatar" />
          ) : (
            <div className="profile-avatar-placeholder">U</div>
          )}
        </div>

        <div className="profile-info">
          <div className="profile-info-item">
            <span>Nombre</span>
            <strong>{user.name}</strong>
          </div>

          <div className="profile-info-item">
            <span>Correo electrónico</span>
            <strong>{user.email}</strong>
          </div>

          <div className="profile-info-item">
            <span>ID Auth0</span>
            <strong>{user.sub}</strong>
          </div>
        </div>
      </section>
    </div>
  );
}