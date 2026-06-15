Requisitos Previos

Antes de empezar, asegúrate de tener instalado:Node.js (versión 18 o superior)Un cliente para probar la API (como Postman o liteclient

Instalación y Ejecución
Sigue estos pasos en tu terminal para poner en marcha la aplicación:

Instalar las dependencias con :
npm install

2 Iniciar el servidor de desarrollo:

npm run dev

El servidor se ejecutará por defecto en http://localhost:3000.

#Endpoints de la API

Obtener datos (GET)Se utiliza para consultar la lista de alumnos o un alumno específico.Ruta: GET /api/estudiantesRespuesta exitosa (200 OK)

json[
{
“id”: 1,
“nombre”: “Carlos Mendoza”,
“grado”: “9no Grado”
}
]:

Crear un registro (POST)Se utiliza para matricular o registrar un nuevo estudiante.Ruta: POST /api/estudiantesCuerpo de la petición (JSON):json{
“nombre”: “Ana Martínez”,
“grado”: “11vo Grado”
}

Usa el código con precaución.3. Actualizar datos (PUT)Se utiliza para modificar la información de un estudiante existente mediante su ID.Ruta: PUT /api/estudiantes/1Cuerpo de la petición (JSON):json{
“nombre”: “Carlos Mendoza”,
“grado”: “10mo Grado”
}

Usa el código con precaución.4. Eliminar un registro (DELETE)Se utiliza para dar de baja a un estudiante del sistema usando su ID.Ruta: DELETE /api/estudiantes/1Respuesta exitosa (200 OK):json{

“mensaje”: “Estudiante eliminado correctamente.