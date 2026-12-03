import React, { useState } from "react";

const NuevoProducto = () => {
    const [producto, guardarProductos] = useState({
        nombre: '',
        precio: ''
    });

    const [archivo, guardarArchivos] = useState('');

    const agregarProducto = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('nombre', producto.nombre);
        formData.append('precio', producto.precio);
        if (archivo) {
            formData.append('imagen', archivo);
        }

        try {
            const res = await fetch('http://localhost:5000/productos', {
                method: 'POST',
                body: formData
            });
            const data = await res.json();
            console.log(data);
            alert('Se agrego un nuevo producto');
        } catch (error) {
            console.log(error);
        }
    };

    const leerDatos = (e) => {
        guardarProductos({
            ...producto,
            [e.target.name]: e.target.value
        });
    };

    const leerArchivo = (e) => {
        if (e.target.files && e.target.files[0]) {
            guardarArchivos(e.target.files[0]);
        }
    };

    return (
        <div>
            <h2>Nuevo Producto</h2>
            <form onSubmit={agregarProducto}>
                <legend>Llena todos los campos</legend>

                <div className="campo">
                    <label>Nombre:</label>
                    <input
                        type="text"
                        placeholder="Nombre Producto"
                        name="nombre"
                        onChange={leerDatos}
                    />
                </div>

                <div className="campo">
                    <label>Precio:</label>
                    <input
                        type="number"
                        name="precio"
                        min="0.00"
                        step="0.01"
                        placeholder="Precio"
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
                        value="Agregar Producto"
                    />
                </div>
            </form>
        </div>
    );
};

export default NuevoProducto;