import React from "react";

const Producto = ({ producto }) => {
  const { _id, nombre, precio, categoria, stock, imagen } = producto;

  return (
    <li className="cliente">
      <div className="info-cliente">
        <p className="nombre">{nombre}</p>
        <p className="empresa">Categoría: {categoria}</p>
        <p>Precio: ${precio}</p>
        <p>Stock: {stock} unidades</p>
        {imagen ? (
          <img
            src={`http://localhost:5000/${imagen}`}
            alt={nombre}
            width={200}
          />
        ) : null}
      </div>
      <div className="acciones">
        <a href="#" className="btn btn-azul">
          <i className="fas fa-pen-alt"></i>
          Editar Producto
        </a>
        <button type="button" className="btn btn-rojo btn-eliminar">
          <i className="fas fa-times"></i>
          Eliminar Producto
        </button>
      </div>
    </li>
  );
};

export default Producto;