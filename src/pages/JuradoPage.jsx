export default function JuradoPage() {
  return (
    <div style={{ padding: "40px" }}>
      <p
        style={{
          display: "inline-block",
          background: "#dcfce7",
          color: "#166534",
          padding: "8px 14px",
          borderRadius: "999px",
          fontSize: "13px",
          fontWeight: "700",
          marginBottom: "14px",
        }}
      >
        Panel jurado
      </p>

      <h1 style={{ marginTop: 0, color: "#051125" }}>Registro de votos</h1>
      <p style={{ color: "#64748b" }}>
        Aquí el jurado podrá registrar el voto de las personas asignadas a su
        mesa de votación.
      </p>
    </div>
  );
}