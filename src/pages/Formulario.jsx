import React, { useState } from "react";

function Formulario() {
  const [nombre, setNombre] = useState("");
  const [carrera, setCarrera] = useState("");
  const [genero, setGenero] = useState("");
  const [comentario, setComentario] = useState("");
  const [acepta, setAcepta] = useState(false);
  const [mensaje, setMensaje] = useState("");
  const [hover, setHover] = useState(false); // 👈 hover

  const enviarFormulario = (e) => {
    e.preventDefault();

    if (nombre === "") {
      setMensaje("Por favor escribe tu nombre");
      return;
    }

    if (carrera === "") {
      setMensaje("Selecciona una carrera");
      return;
    }

    if (!acepta) {
      setMensaje("Debes aceptar los términos");
      return;
    }

    setMensaje("Formulario enviado correctamente");
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        background: "#f1f5f9",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        color: "#1e293b",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "500px",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
        }}
      >
        <form
          onSubmit={enviarFormulario}
          style={{ display: "flex", flexDirection: "column", gap: "15px" }}
        >
          <h2 style={{ textAlign: "center" }}>Registro de Estudiante</h2>

          <label style={{ fontWeight: "bold" }}>Nombre:</label>
          <input
            type="text"
            placeholder="Escribe tu nombre"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "100%",
            }}
          />

          <label style={{ fontWeight: "bold" }}>Carrera:</label>
          <select
            value={carrera}
            onChange={(e) => setCarrera(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "100%",
            }}
          >
            <option value="">Seleccione una carrera</option>
            <option>Gastronomía</option>
            <option>Turismo Sustentable y Gestión Hotelera</option>
            <option>Ingeniería Ambiental</option>
            <option>Ingeniería en Datos e Inteligencia Organizacional</option>
            <option>Ingeniería en Logística y Cadena de Suministro</option>
            <option>Ingeniería Industrial</option>
            <option>Ingeniería en Inteligencia Artificial</option>
          </select>

          <label style={{ fontWeight: "bold" }}>Género:</label>
          <div>
            <label>
              <input
                type="radio"
                value="Hombre"
                checked={genero === "Hombre"}
                onChange={(e) => setGenero(e.target.value)}
              />{" "}
              Hombre
            </label>
            <br />
            <label>
              <input
                type="radio"
                value="Mujer"
                checked={genero === "Mujer"}
                onChange={(e) => setGenero(e.target.value)}
              />{" "}
              Mujer
            </label>
          </div>

          <label style={{ fontWeight: "bold" }}>Comentarios:</label>
          <textarea
            rows="4"
            placeholder="Escribe un comentario"
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              width: "100%",
            }}
          />

          <label>
            <input
              type="checkbox"
              checked={acepta}
              onChange={(e) => setAcepta(e.target.checked)}
            />{" "}
            Acepto los términos
          </label>

          <button
            type="submit"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            style={{
              background: hover ? "#0f172a" : "#1e293b",
              color: "white",
              padding: "12px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
              transition: "all 0.3s ease",
              transform: hover ? "scale(1.05)" : "scale(1)",
            }}
          >
            Enviar
          </button>

          <p style={{ textAlign: "center", fontWeight: "bold" }}>{mensaje}</p>
        </form>
      </div>
    </div>
  );
}

export default Formulario;
