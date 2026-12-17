const express = require('express');
const Clientes = require("../models/Clientes");
const Productos = require('../models/Productos');
const Pedidos = require('../models/Pedidos');
const cliente_controlador = require('../controladores/cliente_controlador');
const producto_controlador = require('../controladores/producto_controlador');
const pedido_controlador = require('../controladores/pedido_controlador');
const usuario_controlador = require('../controladores/usuario_controlador');
const router = express.Router();

module.exports = function () {

    // Clientes
    router.get("/clientes", cliente_controlador.mostrar_clientes);
    router.get('/clientes/:idCliente', cliente_controlador.mostrar_clientes_por_id)
    router.post(
        "/clientes",
        producto_controlador.subirArchivo,
        cliente_controlador.nuevo_cliente
    );
    router.put(
        "/clientes/:idCliente",
        producto_controlador.subirArchivo,
        cliente_controlador.actualizar_cliente
    );

    router.delete("/clientes/:idCliente", cliente_controlador.eliminar_cliente)

    // Productos
    router.get("/productos", async (request, response) => {
        try {
            const productos = await Productos.find({});
            response.json(productos);
        } catch (error) {
            console.log("error", error);
        }
    });
    router.get("/productos/:idProductos", producto_controlador.mostrar_producto_por_id);
    router.post(
        "/productos",
        producto_controlador.subirArchivo,
        producto_controlador.nuevo_producto
    );
    router.put("/productos/:idProductos", producto_controlador.subirArchivo, producto_controlador.actualizar_producto);
    router.delete("/productos/:idProductos", producto_controlador.eliminar_producto);

    // Pedidos
    router.get("/pedidos", pedido_controlador.mostrar_pedidos);
    router.post("/pedidos", pedido_controlador.nuevo_pedido);

    router.post('/crear-usuario', usuario_controlador.RegistrarUsuario);
    router.post('/autenticar-usuario', usuario_controlador.autenticarUsuario);

    return router;
};