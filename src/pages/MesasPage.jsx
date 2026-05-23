import { useEffect, useState } from "react";
import {
  getMesas,
  createMesa,
  updateMesa,
  deleteMesa,
} from "../services/mesas";
import "../styles/mesas.css";

const initialForm = {
  nombre: "",
  direccion: "",
  barrio_id: "",
};

export default function MesasPage() {
  const [mesas, setMesas] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function loadMesas() {
    try {
      setLoading(true);
      setError("");
      const data = await getMesas();
      setMesas(data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar las mesas de votación.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMesas();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "barrio_id" ? value : value,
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

    if (!form.barrio_id) {
      setError("El barrio_id es obligatorio.");
      return;
    }

    const payload = {
      nombre: form.nombre.trim(),
      direccion: form.direccion.trim() || null,
      barrio_id: Number(form.barrio_id),
    };

    try {
      if (editingId) {
        await updateMesa(editingId, payload);
        setMessage("Mesa actualizada correctamente.");
      } else {
        await createMesa(payload);
        setMessage("Mesa creada correctamente.");
      }

      resetForm();
      loadMesas();
    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.detail || "Ocurrió un error al guardar la mesa.");
    }
  }

  function handleEdit(mesa) {
    setEditingId(mesa.id);
    setForm({
      nombre: mesa.nombre || "",
      direccion: mesa.direccion || "",
      barrio_id: mesa.barrio_id || "",
    });
    setMessage("");
    setError("");
  }

  async function handleDelete(id) {
    const confirmDelete = window.confirm("¿Seguro que deseas eliminar esta mesa?");
    if (!confirmDelete) return;

    try {
      await deleteMesa(id);
      setMessage("Mesa eliminada correctamente.");
      if (editingId === id) {
        resetForm();
      }
      loadMesas();
    } catch (err) {
      console.error(err);
      setError("No se pudo eliminar la mesa.");
    }
  }

  return (
    <div className="crud-page">
      <div className="crud-header">
        <div>
          <p className="crud-badge">Gestión institucional</p>
          <h1>Mesas de votación</h1>
          <p className="crud-subtitle">
            Administra las mesas de votación registradas en el sistema.
          </p>
        </div>
      </div>

      <div className="crud-grid">
        <section className="crud-card">
          <h2>{editingId ? "Editar mesa" : "Crear mesa"}</h2>

          <form onSubmit={handleSubmit} className="crud-form">
            <div className="form-group">
              <label>Nombre *</label>
              <input
                type="text"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                placeholder="Ej: Colegio INEM"
              />
            </div>

            <div className="form-group">
              <label>Dirección</label>
              <input
                type="text"
                name="direccion"
                value={form.direccion}
                onChange={handleChange}
                placeholder="Ej: Calle 50 # 48-50"
              />
            </div>

            <div className="form-group">
              <label>Barrio ID *</label>
              <input
                type="number"
                name="barrio_id"
                value={form.barrio_id}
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
          <h2>Listado de mesas</h2>

          {loading ? (
            <p>Cargando mesas...</p>
          ) : mesas.length === 0 ? (
            <p>No hay mesas registradas.</p>
          ) : (
            <div className="table-wrapper">
              <table className="crud-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Dirección</th>
                    <th>Barrio ID</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {mesas.map((mesa) => (
                    <tr key={mesa.id}>
                      <td>{mesa.id}</td>
                      <td>{mesa.nombre}</td>
                      <td>{mesa.direccion || "-"}</td>
                      <td>{mesa.barrio_id}</td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(mesa)}
                          >
                            Editar
                          </button>
                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(mesa.id)}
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