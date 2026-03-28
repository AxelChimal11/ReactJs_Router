function Componentes() {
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
        Componentes en React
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
          Los componentes son la base fundamental de cualquier aplicación en
          React. Permiten dividir la interfaz en pequeñas partes reutilizables,
          facilitando la organización y el mantenimiento del código.
        </p>

        <p>
          Cada componente puede contener su propia estructura, estilos y lógica,
          lo que permite construir aplicaciones complejas de manera más sencilla
          y ordenada.
        </p>

        <h3 style={{ marginTop: "20px" }}>Tipos de componentes</h3>

        <ul style={{ lineHeight: "1.8" }}>
          <li>
            ✔ <strong>Componentes funcionales:</strong> Son los más utilizados
            actualmente y trabajan con hooks.
          </li>
          <li>
            ✔ <strong>Componentes de clase:</strong> Son una forma más antigua,
            menos usada hoy en día.
          </li>
        </ul>

        <h3 style={{ marginTop: "20px" }}>Ventajas de usar componentes</h3>

        <ul style={{ lineHeight: "1.8" }}>
          <li>✔ Reutilización de código</li>
          <li>✔ Mejor organización del proyecto</li>
          <li>✔ Facilitan el mantenimiento</li>
          <li>✔ Permiten crear interfaces dinámicas</li>
        </ul>

        <div
          style={{
            marginTop: "20px",
            padding: "20px",
            background: "#f8fafc",
            borderRadius: "10px",
          }}
        >
          <h3>Importancia en el desarrollo</h3>

          <p>
            Gracias a los componentes, es posible construir aplicaciones
            modernas dividiendo la interfaz en partes pequeñas que trabajan
            juntas. Esto hace que el desarrollo sea más eficiente y escalable.
          </p>

          <p>
            Además, los componentes permiten reutilizar código en diferentes
            partes de la aplicación, reduciendo errores y mejorando la
            productividad.
          </p>
        </div>

        <p style={{ marginTop: "20px" }}>
          En resumen, los componentes son esenciales para crear aplicaciones
          bien estructuradas, dinámicas y fáciles de mantener en React.
        </p>
      </div>
    </div>
  );
}

export default Componentes;
