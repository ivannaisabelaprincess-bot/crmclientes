import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const NuevoCliente = () => {
    const navigate = useNavigate();

    const [cliente, guardarCliente] = useState({
        nombre: "",
        apellido: "",
        empresa: "",
        email: "",
        telefono: ""
    });

    const [archivo, guardarArchivo] = useState(null);

    const leerDatos = (e) => {
        guardarCliente({
            ...cliente,
            [e.target.name]: e.target.value
        });
    };

    const leerArchivo = (e) => {
        if (e.target.files && e.target.files[0]) {
            guardarArchivo(e.target.files[0]);
        }
    };

    const agregarCliente = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append("nombre", cliente.nombre);
        formData.append("apellido", cliente.apellido);
        formData.append("empresa", cliente.empresa);
        formData.append("email", cliente.email);
        formData.append("telefono", cliente.telefono);
        if (archivo) {
            formData.append("imagen", archivo);
        }

        try {
            const res = await fetch("http://localhost:5000/clientes", {
                method: "POST",
                body: formData
            });
            const data = await res.json();
            console.log(data);
            alert("Se agregó un nuevo cliente");
            navigate("/");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>
            <h2>Nuevo Cliente</h2>
            <form onSubmit={agregarCliente}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        placeholder="Nombre Cliente"
                        name="nombre"
                        onChange={leerDatos}
                        required
                    />
                </div>

                <div className="campo">
                    <label>Apellido:</label>
                    <input
                        type="text"
                        placeholder="Apellido Cliente"
                        name="apellido"
                        onChange={leerDatos}
                        required
                    />
                </div>

                <div className="campo">
                    <label>Empresa:</label>
                    <input
                        type="text"
                        placeholder="Empresa Cliente"
                        name="empresa"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Email:</label>
                    <input
                        type="email"
                        placeholder="Email Cliente"
                        name="email"
                        onChange={leerDatos}
                        required
                    />
                </div>

                <div className="campo">
                    <label>Teléfono:</label>
                    <input
                        type="tel"
                        placeholder="Teléfono Cliente"
                        name="telefono"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Imagen:</label>
                    <input
                        type="file"
                        name="imagen"
                        onChange={leerArchivo}
                    />
                </div>

                <div className="enviar">
                    <input
                        type="submit"
                        className="btn btn-azul"
                        value="Agregar Cliente"
                    />
                </div>
            </form>
        </div>
    );
};

export default NuevoCliente;