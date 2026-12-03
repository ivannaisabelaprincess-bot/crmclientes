const Pedidos = require("../models/Pedidos.js")

exports.mostrar_pedidos = async (req, res, next) => {
    try {
        const pedidos = await Pedidos.find({})
            .populate("cliente")
            .populate({
                path: "pedido.producto",
                model: "Productos"
            })
        res.json(pedidos)
    } catch (error) {
        console.log("error", error)
        next()
    }
}

exports.nuevo_pedido = async (req, res, next) => {
    const nuevopedido = new Pedidos(req.body)
    try {
        await nuevopedido.save()
        res.json("Pedido agregado exitosamente :D")
    } catch (error) {
        console.log("error", error)
        next()
    }
}
