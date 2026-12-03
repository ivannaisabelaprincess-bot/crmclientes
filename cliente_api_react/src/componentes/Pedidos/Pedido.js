import React from "react";

const Pedido = ({ pedido }) => {
  const { _id, cliente, pedido: articulos, total } = pedido;

  return (
    <li className="pedido">
      <div className="info-pedido">
        <p className="id">ID Pedido: {_id}</p>
        <p className="nombre">
          Cliente: {cliente ? `${cliente.nombre} ${cliente.apellido}` : "Cliente no disponible"}
        </p>

        <div className="articulos-pedido">
          <p className="productos">Artículos Pedido:</p>
          <ul>
            {articulos.map((item) => (
              <li key={item._id || item.producto?._id}>
                <p>{item.producto?.nombre || "Producto"}</p>
                <p>Precio: ${item.producto?.precio || 0}</p>
                <p>Cantidad: {item.cantidad}</p>
              </li>
            ))}
          </ul>
        </div>

        <p className="total">Total: ${total}</p>
      </div>

      <div className="acciones">
        <button type="button" className="btn btn-rojo btn-eliminar">
          <i className="fas fa-times"></i>
          Eliminar Pedido
        </button>
      </div>
    </li>
  );
};

export default Pedido;
