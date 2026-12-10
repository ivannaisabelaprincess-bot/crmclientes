import React from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const Cliente = ({ cliente }) => {
    const { _id, nombre, apellido, email, empresa, telefono, imagen } = cliente;

    const eliminarCliente = async (idCliente) => {
        const result = await Swal.fire({
            title: "<strong>HTML <u>¿Estás seguro?</u></strong>",
            icon: "info",
            html: "Un cliente eliminado no se puede recuperar.",
            showCloseButton: true,
            showCancelButton: true,
            focusConfirm: false,
            confirmButtonText: "Sí, eliminar",
            confirmButtonAriaLabel: "Thumbs up, great!",
            cancelButtonText: "Cancelar",
            cancelButtonAriaLabel: "Thumbs down",
        });

        if (result.isConfirmed) {
            try {
                const res = await fetch("http://localhost:5000/clientes/" + idCliente, {
                    method: "DELETE",
                });
                if (res.ok) {
                    alert("El cliente se ha eliminado correctamente.");
                    window.location.reload();
                } else {
                    alert("No se pudo eliminar el cliente.");
                }
            } catch (error) {
                console.log(error);
                alert("Error");
            }
        }
    };

    return (
        <li className="cliente">
            <div className="info-cliente">
                <p className="nombre">{nombre} {apellido}</p>
                <p className="empresa">Empresa: {empresa}</p>
                <p>{email}</p>
                <p>Tel: {telefono}</p>
                {imagen ? (
                    <img
                        src={`http://localhost:5000/${imagen}`}
                        alt={`${nombre} ${apellido}`}
                        width={150}
                    />
                ) : null}
            </div>
            <div className="acciones">
                <Link to={`/clientes/editar/${_id}`} className="btn btn-azul">
                    <i className="fas fa-pen-alt"></i>
                    Editar Cliente
                </Link>
                <button
                    type="button"
                    className="btn btn-rojo btn-eliminar"
                    onClick={() => eliminarCliente(_id)}
                >
                    <i className="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div>
        </li>
    );
};

export default Cliente;