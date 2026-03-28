import { useState, useEffect } from "react";

function Hooks() {
  const [contador, setContador] = useState(0);
  const [mensaje, setMensaje] = useState("");

  // 🔥 useEffect
  useEffect(() => {
    setMensaje("El contador cambió a: " + contador);
  }, [contador]);

  return (
    <div
      style={{
        padding: "30px",
        background: "#f1f5f9",
        minHeight: "100vh",
        fontFamily: "Arial",
        color: "#1e293b",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Hooks en React
      </h1>

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          background: "white",
          padding: "25px",
          borderRadius: "12px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <p>
          Los hooks son funciones especiales que permiten utilizar estado y
          otras características dentro de componentes funcionales.
        </p>

        <p>
          <strong>useState</strong> permite guardar valores que pueden cambiar,
          mientras que <strong>useEffect</strong> permite ejecutar acciones
          cuando ocurre un cambio en el componente.
        </p>

        <h3 style={{ marginTop: "20px" }}>¿Qué hace useState?</h3>

        <p>
          useState es un hook que permite guardar y manejar datos dentro de un
          componente. Estos datos pueden cambiar con el tiempo, como por ejemplo
          un contador, un texto o cualquier información que el usuario
          modifique.
        </p>

        <p>
          Cuando el estado cambia, React actualiza automáticamente la interfaz
          para mostrar el nuevo valor, sin necesidad de recargar la página.
        </p>

        <h3 style={{ marginTop: "20px" }}>¿Qué hace useEffect?</h3>

        <p>
          useEffect se utiliza para ejecutar código automáticamente cuando algo
          cambia, como una variable o el estado. Es muy útil para actualizar
          información, mostrar mensajes o realizar acciones adicionales.
        </p>

        <h3 style={{ marginTop: "20px" }}>Ejemplo práctico</h3>

        <div
          style={{
            marginTop: "15px",
            padding: "20px",
            background: "#f8fafc",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <p style={{ fontSize: "20px", fontWeight: "bold" }}>
            Contador: {contador}
          </p>

          <button
            onClick={() => setContador(contador + 1)}
            style={{
              padding: "10px",
              background: "#3b82f6",
              color: "white",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Aumentar
          </button>

          <p style={{ marginTop: "15px", fontWeight: "bold" }}>{mensaje}</p>
        </div>

        <p style={{ marginTop: "20px" }}>
          En este ejemplo, cada vez que el contador cambia, useEffect se ejecuta
          automáticamente y actualiza el mensaje mostrado en pantalla.
        </p>
      </div>
    </div>
  );
}

export default Hooks;
