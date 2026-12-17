import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "../Auth/Auth.css";

const Header = () => {
  const { auth, cerrarSesion } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCerrarSesion = () => {
    cerrarSesion();
    navigate("/iniciar-sesion");
  };

  return (
    <header className="barra barra-rose-gold">
      <div className="contenedor">
        <div className="contenido-barra">
          <h1>CRM - Administrador de Clientes</h1>

          {auth.autenticado && (
            <div className="header-sesion">
              <span className="header-usuario-badge">
                <i className="fas fa-user-circle"></i>
                {auth.usuario?.nombre || auth.usuario?.email || "Usuario"}
              </span>
              <button
                type="button"
                className="btn-cerrar-sesion"
                onClick={handleCerrarSesion}
              >
                <i className="fas fa-sign-out-alt"></i>
                Cerrar Sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
