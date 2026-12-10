const path = require("path");
const Productos = require("../models/Productos.js");
const multer = require("multer");
const shortid = require("shortid");

const configurationMulter = {
    storage: multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, path.join(__dirname, "../uploads"));
        },
        filename: function (req, file, cb) {
            const extension = file.mimetype.split("/")[1];
            cb(null, `${shortid.generate()}.${extension}`);
        }
    }),
    fileFilter(req, file, cb) {
        if (file.mimetype === "image/jpeg" || file.mimetype === "image/png") {
            cb(null, true);
        } else {
            cb(new Error("Formato no válido"));
        }
    }
};

const upload = multer(configurationMulter).single("imagen");

// sube un archivo
exports.subirArchivo = (req, res, next) => {
    upload(req, res, function (error) {
        if (error) {
            return res.status(400).json({ mensaje: error.message || "Error al subir el archivo" });
        }
        return next();
    });
};

exports.mostrar_productos = async (req, res, next) => {
    try {
        const productos = await Productos.find({});
        res.json(productos);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.mostrar_producto_por_id = async (req, res, next) => {
    try {
        const producto = await Productos.findById(req.params.idProductos);
        if (!producto) {
            return res.status(404).json({ mensaje: "Ese producto no existe" });
        }
        return res.json(producto);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.nuevo_producto = async (req, res, next) => {
    const nuevoproducto = new Productos(req.body);
    try {
        if (req.file && req.file.filename) {
            nuevoproducto.imagen = req.file.filename;
        }
        await nuevoproducto.save();
        res.json("Producto agregado exitosamente :D");
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.actualizar_producto = async (req, res, next) => {
    try {
        const { idProductos } = req.params;
        let productoActualizado = { ...req.body };

        if (req.file && req.file.filename) {
            productoActualizado.imagen = req.file.filename;
        } else {
            const productoAnterior = await Productos.findById(idProductos);
            if (productoAnterior && productoAnterior.imagen) {
                productoActualizado.imagen = productoAnterior.imagen;
            }
        }

        const producto = await Productos.findOneAndUpdate(
            { _id: idProductos },
            productoActualizado,
            { returnDocument: "after" }
        );
        res.json(producto);
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};

exports.eliminar_producto = async (req, res, next) => {
    try {
        const producto = await Productos.findOneAndDelete({
            _id: req.params.idProductos
        });
        if (!producto) {
            return res.status(404).json({ mensaje: "Ese producto no existe" });
        }
        res.json({
            mensaje: "ESTE PRODUCTO HA SIDO ELIMINADO :("
        });
    } catch (error) {
        console.log("error", error);
        next(error);
    }
};