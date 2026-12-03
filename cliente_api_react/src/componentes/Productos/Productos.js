import React, { useEffect, useState } from "react";
import Producto from "./Producto";
import { Link } from "react-router-dom";

const Productos = () => {
  const [productos, guardarProductos] = useState([]);

  const consultar_api = async () => {
    try {
      const respuesta = await fetch("http://localhost:5000/productos");
      const datos = await respuesta.json();
      console.log(datos);
      guardarProductos(datos);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    consultar_api();
  }, []);

  return (
    <>
      <h1>Productos</h1>
      <Link to= {"/productos/nuevo"} className="btn btn-verde nvo-cliente" >
      <i className ="fas fa-plus-circle"></i>
      Nuevo Producto</Link>
      <ul>
        {productos.map((producto) => (
          <Producto key={producto._id} producto={producto} />
        ))}
      </ul>
    </>
  );
};

export default Productos;
