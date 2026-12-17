import React, { useContext } from "react";
import "./App.css";
import Header from "./componentes/layout/Header";
import Navegacion from "./componentes/layout/Navegacion.js";
import {
  Route,
  BrowserRouter as Router,
  Routes,
  Navigate,
  useLocation,
} from "react-router-dom";
import Clientes from "./componentes/Clientes/Clientes.js";
import NuevoCliente from "./componentes/Clientes/NuevoCliente.js";
import EditarClientes from "./componentes/Clientes/Editar_Clientes.js";
import Pedidos from "./componentes/Pedidos/Pedidos.js";
import Productos from "./componentes/Productos/Productos.js";
import NuevoProducto from "./componentes/Productos/NuevoProducto.js";
import Login from "./componentes/Auth/Login.js";
import Registro from "./componentes/Auth/Registro.js";
import { AuthProvider, AuthContext } from "./context/AuthContext.js";

const RutaProtegida = ({ children }) => {
  const { auth } = useContext(AuthContext);
  if (!auth.autenticado) {
    return <Navigate to="/iniciar-sesion" replace />;
  }
  return children;
};

const ContenidoApp = () => {
  const location = useLocation();
  const { auth } = useContext(AuthContext);

  const esRutaAuth =
    location.pathname === "/iniciar-sesion" ||
    location.pathname === "/registrar";

  if (esRutaAuth) {
    return (
      <Routes>
        <Route
          path="/iniciar-sesion"
          element={
            auth.autenticado ? <Navigate to="/" replace /> : <Login />
          }
        />
        <Route path="/registrar" element={<Registro />} />
      </Routes>
    );
  }

  return (
    <div>
      <Header />
      <div className="grid contenedor contenido-principal">
        <Navegacion />
        <main className="caja-contenido col-9">
          <Routes>
            <Route
              path="/"
              element={
                <RutaProtegida>
                  <Clientes />
                </RutaProtegida>
              }
            />
            <Route
              path="/clientes/nuevo"
              element={
                <RutaProtegida>
                  <NuevoCliente />
                </RutaProtegida>
              }
            />
            <Route
              path="/clientes/editar/:id"
              element={
                <RutaProtegida>
                  <EditarClientes />
                </RutaProtegida>
              }
            />
            <Route
              path="/pedidos"
              element={
                <RutaProtegida>
                  <Pedidos />
                </RutaProtegida>
              }
            />
            <Route
              path="/productos"
              element={
                <RutaProtegida>
                  <Productos />
                </RutaProtegida>
              }
            />
            <Route
              path="/productos/nuevo"
              element={
                <RutaProtegida>
                  <NuevoProducto />
                </RutaProtegida>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <ContenidoApp />
      </Router>
    </AuthProvider>
  );
}

export default App;
