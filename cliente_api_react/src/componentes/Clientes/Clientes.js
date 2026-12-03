import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cliente from "./Cliente";

const Clientes = () => {
    const [clientes, guardarClientes] = useState([]);

    const consultar_api = async () => {
        try {
            const respuesta = await fetch("http://localhost:5000/clientes");
            const datos = await respuesta.json();
            console.log(datos);
            guardarClientes(datos);
        } catch (error) {
            console.log(error);
        }
    };

    useEffect(() => {
        consultar_api();
    }, []);

    return (
        <>
            <h1>Clientes</h1>
            <Link to="/clientes/nuevo" className="btn btn-verde nvo-cliente">
                <i className="fas fa-plus-circle"></i>
                Nuevo Cliente
            </Link>
            <ul>
                {clientes.map((cliente) => (
                    <Cliente key={cliente._id} cliente={cliente} />
                ))}
            </ul>
        </>
    );
};

export default Clientes;