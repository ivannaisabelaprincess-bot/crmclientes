import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Editar_Clientes = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [cliente, guardarClientes] = useState({
        nombre: "",
        apellido: "",
        empresa: "",
        email: "",
        telefono: ""
    });

    const [archivo, guardarArchivo] = useState(null);

    const consultar_api = async () => {
        try {
            const respuesta = await fetch("http://localhost:5000/clientes/" + id);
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

    const editarCliente = async (e) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append("nombre", cliente.nombre);
        formData.append("apellido", cliente.apellido);
        formData.append("email", cliente.email);
        formData.append("empresa", cliente.empresa);
        formData.append("telefono", cliente.telefono);
        if (archivo) {
            formData.append("imagen", archivo);
        }

        try {
            const res = await fetch("http://localhost:5000/clientes/" + id, {
                method: "PUT",
                body: formData,
            });
            const data = await res.json();
            if (res.ok) {
                alert("Cliente editado correctamente" + (data.mensaje ? ` - ${data.mensaje}` : ""));
                navigate("/");
            } else {
                alert("No se pudo editar el cliente");
            }
        } catch (error) {
            console.log("Error", error);
        }
    };

    const leerDatos = (e) => {
        guardarClientes({
            ...cliente,
            [e.target.name]: e.target.value
        });
    };

    const leerArchivo = (e) => {
        if (e.target.files && e.target.files[0]) {
            guardarArchivo(e.target.files[0]);
        }
    };

    return (
        <div>
            <h2>Editar Cliente</h2>
            <form onSubmit={editarCliente}>
                <legend>Edita los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        placeholder="Nombre Cliente"
                        name="nombre"
                        value={cliente.nombre || ""}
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
                        value={cliente.apellido || ""}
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
                        value={cliente.empresa || ""}
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Email:</label>
                    <input
                        type="email"
                        placeholder="Email Cliente"
                        name="email"
                        value={cliente.email || ""}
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
                        value={cliente.telefono || ""}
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
                        value="Guardar Cambios"
                    />
                </div>
            </form>
        </div>
    );
};

export default Editar_Clientes;