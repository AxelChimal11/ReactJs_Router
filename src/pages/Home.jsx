function Home() {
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
      <p style={{ textAlign: "center", fontWeight: "bold" }}>
        Autor: Axel Jesus Chimal Chan
      </p>

      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        Bienvenido a mi aplicación
      </h1>

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
          background: "white",
          padding: "25px",
          borderRadius: "10px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        }}
      >
        <p>
          Esta aplicación fue desarrollada utilizando React, una de las
          librerías más utilizadas para crear interfaces web modernas. También
          se utilizó React Router para implementar la navegación entre
          diferentes páginas sin necesidad de recargar el navegador.
        </p>

        <p>
          El objetivo de este proyecto es demostrar el uso de distintas
          herramientas fundamentales de React, como los componentes, el manejo
          de estado mediante hooks y la creación de formularios interactivos.
        </p>

        <h3 style={{ marginTop: "20px" }}>¿Qué puedes encontrar aquí?</h3>

        <ul style={{ marginTop: "10px", lineHeight: "1.8" }}>
          <li>
            📌 <strong>Formulario:</strong> Un formulario donde puedes ingresar
            datos como nombre, carrera, género y comentarios.
          </li>

          <li>
            📌 <strong>Hooks:</strong> Explicación y ejemplo práctico del uso de
            useState y useEffect en React para manejar información dinámica.
          </li>

          <li>
            📌 <strong>Componentes:</strong> Información sobre cómo se organizan
            las aplicaciones en React mediante componentes reutilizables.
          </li>
        </ul>

        <h3 style={{ marginTop: "20px" }}>Importancia de React</h3>

        <p>
          React permite desarrollar aplicaciones más rápidas, organizadas y
          fáciles de mantener. Gracias a su estructura basada en componentes, es
          posible reutilizar código y crear interfaces dinámicas que mejoran la
          experiencia del usuario.
        </p>

        <p>
          Además, el uso de herramientas como React Router facilita la
          navegación dentro de la aplicación, haciendo que todo funcione de
          manera más fluida y profesional.
        </p>

        <p style={{ marginTop: "20px", fontWeight: "bold" }}>
          Usa el menú superior para explorar cada sección de la aplicación.
        </p>
      </div>
    </div>
  );
}

export default Home;
