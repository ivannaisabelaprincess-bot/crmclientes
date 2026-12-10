import React from "react";

const Cliente = ({ cliente }) => {
    const { _id, nombre, apellido, email, empresa, telefono, imagen } = cliente;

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
                <a href="#" className="btn btn-azul">
                    <i className="fas fa-pen-alt"></i>
                    Editar Cliente
                </a>
                <button type="button" className="btn btn-rojo btn-eliminar">
                    <i className="fas fa-times"></i>
                    Eliminar Cliente
                </button>
            </div>
        </li>
    );
};


export default Cliente;