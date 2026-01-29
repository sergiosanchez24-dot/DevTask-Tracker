require('dotenv').config(); // Lee el .env 
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Task = require('./models/Task');

const app = express();
const PORT = process.env.PORT || 3000; // Puerto 3000

// Middlewares
app.use(express.json()); // Para entender el JSON que llega del front
app.use(cors()); // Permite peticiones desde el frontend

// Conexión a MongoDB Atlas 
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Conectado a MongoDB Atlas'))
    .catch(err => console.error('Error de conexión:', err));

// --- RUTAS API REST ---

// 1. GET: Visualizar todas las tareas
app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find().sort({ fecha: -1 }); // Las más nuevas primero
        res.status(200).json(tasks);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener tareas' });
    }
});

// 2. POST: Crear nueva tarea
app.post('/api/tasks', async (req, res) => {
    try {
        const { titulo, tecnologia } = req.body;

        if (!titulo || !tecnologia) {
            return res.status(400).json({ message: 'Faltan campos obligatorios' });
        }
        
        const newTask = new Task({ titulo, tecnologia });
        await newTask.save();
        res.status(201).json(newTask);
    } catch (error) {
        res.status(500).json({ error: 'Error al guardar tarea' });
    }
});

// 3. DELETE: Eliminar tarea
app.delete('/api/tasks/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await Task.findByIdAndDelete(id);
        
        if (!deletedTask) {
            return res.status(404).json({ message: 'Tarea no encontrada' });
        }
        
        res.status(200).json({ message: 'Tarea eliminada correctamente' });
    } catch (error) {
        res.status(500).json({ error: 'Error al eliminar tarea' });
    }
});

// Arrancar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});