const Clientes = require("../models/Clientes.js");

exports.mostrar_clientes = async (req, res, next) => {
    try {
        const clientes = await Clientes.find({});
        res.json(clientes);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.nuevo_cliente = async (req, res, next) => {
    const nuevocliente = new Clientes(req.body);
    try {
        if (req.file && req.file.filename) {
            nuevocliente.imagen = req.file.filename;
        }
        await nuevocliente.save();
        res.json("Cliente agregado exitosamente :D");
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.actualizar_cliente = async (req, res, next) => {
    try {
        const { idCliente } = req.params;
        let clienteActualizado = { ...req.body };

        if (req.file && req.file.filename) {
            clienteActualizado.imagen = req.file.filename;
        } else {
            const clienteAnterior = await Clientes.findById(idCliente);
            if (clienteAnterior && clienteAnterior.imagen) {
                clienteActualizado.imagen = clienteAnterior.imagen;
            }
        }

        const cliente = await Clientes.findOneAndUpdate(
            { _id: idCliente },
            clienteActualizado,
            { returnDocument: "after" }
        );
        res.json(cliente);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.mostrar_clientes_por_id = async (req, res, next) => {
    try {
        const cliente = await Clientes.findById(req.params.idCliente);
        if (!cliente) {
            return res.status(404).json({ mensaje: "Este cliente no existe" });
        }
        return res.json(cliente);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.eliminar_cliente = async (req, res, next) => {
    try {
        const cliente = await Clientes.findOneAndDelete({
            _id: req.params.idCliente
        });
        if (!cliente) {
            return res.status(404).json({ mensaje: "Este cliente no existe" });
        }
        res.json({
            mensaje: "ESTE CLIENTE HA SIDO ELIMINADO :("
        });
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};