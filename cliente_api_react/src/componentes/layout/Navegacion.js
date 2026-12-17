import React from "react";
import { Link } from "react-router-dom";

const Navegacion = () => {
  return (
    <aside className="sidebar col-3">
      <h2>Administración</h2>
      <nav className="navegacion">
        <Link to={"/"} className="clientes">
          Clientes
        </Link>
        <Link to={"/productos"} className="productos">
          Productos
        </Link>
        <Link to={"/pedidos"} className="pedidos">
          Pedidos
        </Link>
        <Link to={"/registrar"} className="clientes">
          Registrar Usuario
        </Link>
      </nav>
    </aside>
  );
};

export default Navegacion;
