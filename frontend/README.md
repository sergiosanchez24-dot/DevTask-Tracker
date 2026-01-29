# DevTask Tracker

Aplicación Web Full Stack diseñada para la gestión y seguimiento de tareas en entornos de desarrollo. El proyecto implementa una arquitectura cliente-servidor conectada a una base de datos NoSQL en la nube.

## Tecnologias Utilizadas

* **Frontend:** HTML5, CSS3 (Diseño Responsive) y JavaScript (Vanilla ES6+).
* **Backend:** Node.js y Express.js.
* **Base de Datos:** MongoDB Atlas (DBaaS).
* **Control de Versiones:** Git y GitHub.

## Instrucciones de Instalacion y Despliegue

Siga estos pasos para ejecutar el proyecto en un entorno local:

1.  Clonar el repositorio en su maquina local.
2.  Acceder a la carpeta del servidor mediante la terminal: `cd backend`
3.  Instalar las dependencias necesarias del proyecto: `npm install`
4.  Configuracion de variables de entorno:
    * Crear un archivo llamado `.env` en la carpeta `backend`.
    * Definir la variable `MONGO_URI` con su cadena de conexion a MongoDB Atlas.
    * Definir el puerto (opcional): `PORT=3000`.
5.  Iniciar el servidor backend: `node server.js`
6.  Abrir el archivo `frontend/index.html` en su navegador web preferido.

## Funcionalidades Principales

* Registro de nuevas tareas especificando titulo y tecnologia asociada.
* Visualizacion dinamica de tareas almacenadas en la base de datos.
* Persistencia de datos en la nube mediante MongoDB Atlas.
* Interfaz de usuario adaptativa con modo oscuro.