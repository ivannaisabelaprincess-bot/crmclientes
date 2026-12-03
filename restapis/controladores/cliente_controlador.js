const Clientes = require("../models/Clientes.js");

exports.mostrar_clientes = async (req, res, next) => {
    try {
        const clientes = await Clientes.find({});
        res.json(clientes);
    } catch (error) {
        console.log("error", error);
        next();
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
        next();
    }
};

exports.actualizar_cliente = async (req, res, next) => {
    try {
        let clienteActualizado = { ...req.body };

        if (req.file && req.file.filename) {
            clienteActualizado.imagen = req.file.filename;
        } else {
            const clienteAnterior = await Clientes.findById(req.params.idCliente);
            if (clienteAnterior && clienteAnterior.imagen) {
                clienteActualizado.imagen = clienteAnterior.imagen;
            }
        }

        const cliente = await Clientes.findOneAndUpdate(
            { _id: req.params.idCliente },
            clienteActualizado,
            { new: true }
        );
        res.json(cliente);
    } catch (error) {
        console.log("error", error);
        next();
    }
};