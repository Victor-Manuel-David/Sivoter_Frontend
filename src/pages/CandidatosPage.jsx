import { useEffect, useState } from "react";
import {
  getCandidatos,
  createCandidato,
  updateCandidato,
  deleteCandidato,
} from "../services/candidatos";
import "../styles/mesas.css";

const initialForm = {
  nombre: "",
  partido_id: "",
  votacion_id: "",
  tipo_cargo_id: "",
  departamento_id: "",
  municipio_id: "",
};

export default function CandidatosPage() {
  const [candidatos, setCandidatos] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadCandidatos() {
    try {
      setLoading(true);
      setError("");
      const data = await getCandidatos();
      setCandidatos(data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los candidatos.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCandidatos();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function resetForm() {
    setForm(initialForm);
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!form.nombre.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }

    if (!form.partido_id || !form.votacion_id || !form.tipo_cargo_id) {
      setError("Partido, votación y tipo de cargo son obligatorios.");
      return;
    }

    const payload = {
      nombre: form.nombre.trim(),
      partido_id: Number(form.partido_id),
      votacion_id: Number(form.votacion_id),
      tipo_cargo_id: Number(form.tipo_cargo_id),
      departamento_id: form.departamento_id ? Number(form.departamento_id) : null,
      municipio_id: form.municipio_id ? Number(form.municipio_id) : null,
    };

    try {
      if (editingId) {
        await updateCandidato(editingId, payload);
        setMessage("Candidato actualizado correctamente.");
      } else {
        await createCandidato(payload);
        setMessage("Candidato creado correctamente.");
      }

      resetForm();
      loadCandidatos();
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.detail || "Ocurrió un error al guardar el candidato.");
    }
  }

  function handleEdit(candidato) {
    setEditingId(candidato.id);
    setForm({
      nombre: candidato.nombre || "",
      partido_id: candidato.partido_id || "",
      votacion_id: candidato.votacion_id || "",
      tipo_cargo_id: candidato.tipo_cargo_id || "",
      departamento_id: candidato.departamento_id || "",
      municipio_id: candidato.municipio_id || "",
    });
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar este candidato?");
    if (!confirmDelete) return;

    try {
      await deleteCandidato(id);
      setMessage("Candidato eliminado correctamente.");
      if (editingId === id) {
        resetForm();
      }
      loadCandidatos();
    } catch (err) {
      console.error(err);
      setError("No se pudo eliminar el candidato.");
    }
  }

  return (
    <div className="crud-page">
      <div className="crud-header">
        <div>
          <p className="crud-badge">Gestión institucional</p>
          <h1>Candidatos</h1>
          <p className="crud-subtitle">
            Administra los candidatos registrados en el sistema.
          </p>
        </div>
      </div>

      <div className="crud-grid">
        <section className="crud-card">
          <h2>{editingId ? "Editar candidato" : "Crear candidato"}</h2>

          <form onSubmit={handleSubmit} className="crud-form">
            <div className="form-group">
              <label>Nombre *</label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej: Juan Pérez"
              />
            </div>

            <div className="form-group">
              <label>Partido ID *</label>
              <input
                type="number"
                name="partido_id"
                value={form.partido_id}
                onChange={handleChange}
                placeholder="Ej: 1"
              />
            </div>

            <div className="form-group">
              <label>Votación ID *</label>
              <input
                type="number"
                name="votacion_id"
                value={form.votacion_id}
                onChange={handleChange}
                placeholder="Ej: 1"
              />
            </div>

            <div className="form-group">
              <label>Tipo Cargo ID *</label>
              <input
                type="number"
                name="tipo_cargo_id"
                value={form.tipo_cargo_id}
                onChange={handleChange}
                placeholder="Ej: 1"
              />
            </div>

            <div className="form-group">
              <label>Departamento ID</label>
              <input
                type="number"
                name="departamento_id"
                value={form.departamento_id}
                onChange={handleChange}
                placeholder="Ej: 1"
              />
            </div>

            <div className="form-group">
              <label>Municipio ID</label>
              <input
                type="number"
                name="municipio_id"
                value={form.municipio_id}
                onChange={handleChange}
                placeholder="Ej: 1"
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="primary-btn">
                {editingId ? "Actualizar" : "Crear"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={resetForm}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          {message && <p className="success-msg">{message}</p>}
          {error && <p className="error-msg">{error}</p>}
        </section>

        <section className="crud-card">
          <h2>Listado de candidatos</h2>

          {loading ? (
            <p>Cargando candidatos...</p>
          ) : candidatos.length === 0 ? (
            <p>No hay candidatos registrados.</p>
          ) : (
            <div className="table-wrapper">
              <table className="crud-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Partido</th>
                    <th>Votación</th>
                    <th>Tipo Cargo</th>
                    <th>Departamento</th>
                    <th>Municipio</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {candidatos.map((candidato) => (
                    <tr key={candidato.id}>
                      <td>{candidato.id}</td>
                      <td>{candidato.nombre}</td>
                      <td>{candidato.partido_id}</td>
                      <td>{candidato.votacion_id}</td>
                      <td>{candidato.tipo_cargo_id}</td>
                      <td>{candidato.departamento_id ?? "-"}</td>
                      <td>{candidato.municipio_id ?? "-"}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(candidato)}
                          >
                            Editar
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(candidato.id)}
                          >
                            Eliminar
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}