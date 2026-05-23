import { useAuth0 } from "@auth0/auth0-react";
import { Link } from "react-router-dom";
import { hasRole, ROLES } from "../auth/roles";
import "../styles/home.css";

export default function HomePage() {
  const { loginWithRedirect, isAuthenticated, user } = useAuth0();

  const isAdmin = hasRole(user, ROLES.ADMIN);
  const isJurado = hasRole(user, ROLES.JURADO);

  return (
    <div className="landing-page">
      <main className="landing-main" id="inicio">
        <div className="landing-bg-overlay"></div>

        <section className="landing-hero">
          <div className="landing-hero-logo-wrap">
            <div className="landing-hero-logo">🏛️</div>
          </div>

          <h1 className="landing-title">
            SIVOTER: <span>Integridad Electoral Soberana</span>
          </h1>

          <p className="landing-subtitle">
            La plataforma institucional para la gestión y supervisión de procesos
            electorales, administración de candidatos, configuración de mesas de
            votación y control seguro del acceso al sistema.
          </p>

          <div className="landing-actions">
            {!isAuthenticated ? (
              <button
                className="landing-primary-action"
                onClick={() =>
                  loginWithRedirect({
                    appState: { returnTo: "/dashboard" },
                  })
                }
              >
                Iniciar sesión
              </button>
            ) : (
              <Link
                to="/dashboard"
                className="landing-primary-action landing-link-btn"
              >
                Entrar al panel
              </Link>
            )}

            {isAdmin && (
              <>
                <Link
                  to="/candidatos"
                  className="landing-secondary-action landing-link-btn"
                >
                  Ver candidatos
                </Link>

                <Link
                  to="/mesas"
                  className="landing-secondary-action landing-link-btn"
                >
                  Ver mesas
                </Link>
              </>
            )}

            {isJurado && (
              <Link
                to="/jurado"
                className="landing-secondary-action landing-link-btn"
              >
                Ir al panel de jurado
              </Link>
            )}
          </div>

          {isAuthenticated && (
            <div className="landing-user-box">
              <p>
                Bienvenido, <strong>{user?.name}</strong>
              </p>
              <span>Tu sesión ya está activa en la plataforma.</span>
            </div>
          )}

          <div className="landing-badges">
            <div className="landing-badge">
              <span>✔</span>
              <small>Auditado</small>
            </div>
            <div className="landing-badge">
              <span>🔐</span>
              <small>Seguro</small>
            </div>
            <div className="landing-badge">
              <span>⚖</span>
              <small>Institucional</small>
            </div>
            <div className="landing-badge">
              <span>📋</span>
              <small>Trazable</small>
            </div>
          </div>
        </section>

        <aside className="landing-side-card">
          <h3>Funciones principales</h3>
          <ul>
            {isAdmin && (
              <>
                <li>Gestión de candidatos</li>
                <li>Administración de mesas de votación</li>
              </>
            )}

            {isJurado && <li>Registro de votos en mesa asignada</li>}

            <li>Autenticación segura con Auth0</li>
            <li>Supervisión del proceso electoral</li>
            <li>Consulta centralizada de información</li>
          </ul>
        </aside>
      </main>

      <section className="landing-feature-section" id="auditoria">
        <div className="landing-feature-card">
          <h3>Auditoría</h3>
          <p>
            La plataforma está pensada para mantener control y seguimiento sobre
            el proceso electoral.
          </p>
        </div>

        <div className="landing-feature-card" id="resultados">
          <h3>Resultados</h3>
          <p>
            Consulta y organización de la información relevante del sistema de
            forma centralizada.
          </p>
        </div>

        <div className="landing-feature-card" id="seguridad">
          <h3>Seguridad</h3>
          <p>
            Control de acceso con autenticación segura y estructura preparada
            para proteger tu información.
          </p>
        </div>
      </section>

      <footer className="landing-footer">
        <div>
          <strong>SIVOTER</strong>
          <span> © 2026. Sistema institucional de gestión electoral.</span>
        </div>

        <div className="landing-footer-links">
          <a href="#inicio">Inicio</a>
        </div>
      </footer>
    </div>
  );
}