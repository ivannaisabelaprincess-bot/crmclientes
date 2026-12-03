import React, { useEffect, useState } from "react";
import Pedido from "./Pedido";

const Pedidos = () => {
  const [pedidos, guardarPedidos] = useState([]);

  const consultar_api = async () => {
    try {
      const respuesta = await fetch("http://localhost:5000/pedidos");
      const datos = await respuesta.json();
      console.log(datos);
      guardarPedidos(datos);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    consultar_api();
  }, []);

  return (
    <>
      <h1>Pedidos</h1>
      <ul className="listado-pedidos">
        {pedidos.map((pedido) => (
          <Pedido key={pedido._id} pedido={pedido} />
        ))}
      </ul>
    </>
  );
};

export default Pedidos;
