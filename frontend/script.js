const API_URL = 'http://localhost:3000/api/tasks';
const form = document.getElementById('task-form');
const tasksContainer = document.getElementById('tasks-container');

// 1. Cargar tareas al iniciar
document.addEventListener('DOMContentLoaded', fetchTasks);

// Función GET
async function fetchTasks() {
    try {
        const res = await fetch(API_URL);
        const tasks = await res.json();
        renderTasks(tasks);
    } catch (error) {
        console.error('Error cargando tareas:', error);
    }
}

// Función Renderizar
function renderTasks(tasks) {
    tasksContainer.innerHTML = ''; // Limpiar lista
    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-card';
        taskDiv.innerHTML = `
            <div>
                <h3>${task.titulo}</h3>
                <small>Tech: <strong>${task.tecnologia}</strong> | Estado: ${task.estado}</small>
            </div>
            <button class="btn-delete" onclick="deleteTask('${task._id}')">Eliminar</button>
        `;
        tasksContainer.appendChild(taskDiv);
    });
}

// 2. Crear Tarea (POST)
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const titulo = document.getElementById('title').value;
    const tecnologia = document.getElementById('tech').value;

    try {
        await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ titulo, tecnologia })
        });
        form.reset(); // Limpiar formulario
        fetchTasks(); // Recargar lista sin F5
    } catch (error) {
        console.error('Error creando tarea:', error);
    }
});

// 3. Eliminar Tarea (DELETE)
async function deleteTask(id) {
    if(!confirm('¿Estás seguro de borrar esta tarea?')) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        fetchTasks(); // Actualizar vista
    } catch (error) {
        console.error('Error eliminando:', error);
    }
}