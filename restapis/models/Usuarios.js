const mongoose = require("mongoose")
const Schema = mongoose.Schema
const usuariosSchema = new Schema ({
    email: {
        type: String ,
        trim : true,
        unique: true,
        lowercase: true,
        required: true
    },

    nombre: {
        type: String ,
        trim : true
    },
    password: {
        type: String ,
        trim : true,
        required: true
    },
})

module.exports = mongoose.model("Usuarios", usuariosSchema);
