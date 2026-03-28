import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Formulario from "./pages/Formulario";
import Hooks from "./pages/Hooks";
import Componentes from "./pages/Componentes";

function App() {
  return (
    <BrowserRouter>
      <nav
        style={{
          background: "#1e293b",
          padding: "15px",
          display: "flex",
          justifyContent: "center",
          gap: "20px",
        }}
      >
        <Link style={{ color: "white", textDecoration: "none" }} to="/">
          Inicio
        </Link>
        <Link
          style={{ color: "white", textDecoration: "none" }}
          to="/formulario"
        >
          Formulario
        </Link>
        <Link style={{ color: "white", textDecoration: "none" }} to="/hooks">
          Hooks
        </Link>
        <Link
          style={{ color: "white", textDecoration: "none" }}
          to="/componentes"
        >
          Componentes
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/formulario" element={<Formulario />} />
        <Route path="/hooks" element={<Hooks />} />
        <Route path="/componentes" element={<Componentes />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
