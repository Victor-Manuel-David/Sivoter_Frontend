import { useAuth0 } from "@auth0/auth0-react";
import { hasRole, ROLES } from "../auth/roles";
import "../styles/dashboard.css";

export default function DashboardPage() {
  const { user } = useAuth0();

  const isAdmin = hasRole(user, ROLES.ADMIN);
  const isJurado = hasRole(user, ROLES.JURADO);

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-badge">Panel institucional</p>
          <h1>Dashboard SIVOTER</h1>
          <p className="dashboard-subtitle">
            Bienvenido al panel principal del sistema.
          </p>
        </div>

        <div className="dashboard-user-card">
          <span className="dashboard-user-label">Sesión activa</span>
          <strong>{user?.name || "Usuario autenticado"}</strong>
          <small>{user?.email}</small>
        </div>
      </header>

      {isAdmin && (
        <>
          <section className="dashboard-stats">
            <div className="dashboard-stat-card">
              <h3>Candidatos</h3>
              <p className="stat-value">CRUD</p>
              <span>Administración completa</span>
            </div>

            <div className="dashboard-stat-card">
              <h3>Mesas</h3>
              <p className="stat-value">CRUD</p>
              <span>Administración completa</span>
            </div>

            <div className="dashboard-stat-card">
              <h3>Usuarios</h3>
              <p className="stat-value">Roles</p>
              <span>Control por perfil</span>
            </div>

            <div className="dashboard-stat-card">
              <h3>Sistema</h3>
              <p className="stat-value">Admin</p>
              <span>Vista administrativa</span>
            </div>
          </section>

          <section className="dashboard-content-grid">
            <div className="dashboard-panel">
              <h2>Administrador</h2>
              <p>
                Puedes gestionar entidades del sistema como candidatos, mesas de
                votación y otras configuraciones administrativas.
              </p>
            </div>

            <div className="dashboard-panel">
              <h2>Permisos</h2>
              <ul className="dashboard-actions-list">
                <li>Crear entidades</li>
                <li>Editar entidades</li>
                <li>Eliminar registros</li>
                <li>Consultar información general</li>
              </ul>
            </div>
          </section>
        </>
      )}

      {isJurado && (
        <>
          <section className="dashboard-stats">
            <div className="dashboard-stat-card">
              <h3>Rol</h3>
              <p className="stat-value">Jurado</p>
              <span>Acceso controlado</span>
            </div>

            <div className="dashboard-stat-card">
              <h3>Función</h3>
              <p className="stat-value">Voto</p>
              <span>Registro en mesa</span>
            </div>
          </section>

          <section className="dashboard-content-grid">
            <div className="dashboard-panel">
              <h2>Jurado de votación</h2>
              <p>
                Desde tu panel podrás registrar el voto de los ciudadanos que
                voten en tu mesa asignada.
              </p>
            </div>

            <div className="dashboard-panel">
              <h2>Permisos</h2>
              <ul className="dashboard-actions-list">
                <li>Registrar votos</li>
                <li>Consultar la información asociada a su mesa</li>
              </ul>
            </div>
          </section>
        </>
      )}
    </div>
  );
}