const mongoose = require('mongoose');

const TaskSchema = new mongoose.Schema({
    titulo: { 
        type: String, 
        required: true //Campo obligatorio
    },
    tecnologia: { 
        type: String, 
        required: true
    },
    estado: { 
        type: String, 
        enum: ['pending', 'done'], //Limitamos los valores permitidos
        default: 'pending' //
    },
    fecha: { 
        type: Date, 
        default: Date.now //Fecha automática
    }
});

module.exports = mongoose.model('Task', TaskSchema);