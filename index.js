import 'dotenv/config';
import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;


app.use(express.json());

app.listen(PORT, () => {

    console.info(`El servidor esta corriendo en http://localhost:${PORT}`);
    
});

app.get('/', (req, res) => {
  res.json({
    message: 'API del Colegio Santa Cecilia',
  });
});

const alumnos = [
  { nombre: "Alejandro García",  correo: "alejandro.garcia@email.com",  nota: 8.5 },
  { nombre: "Beatriz López",     correo: "b.lopez99@email.com",         nota: 9.2 },
  { nombre: "Carlos Mendoza",    correo: "mendoza.carlos@email.com",    nota: 7.8 },
  { nombre: "Diana Martínez",    correo: "diana.mtz@email.com",         nota: 9.5 },
  { nombre: "Eduardo Torres",    correo: "e.torres.edu@email.com",      nota: 6.4 },
  { nombre: "Fernanda Ruiz",     correo: "fer.ruiz.v@email.com",        nota: 8.8 },
  { nombre: "Gabriel Soto",      correo: "g.soto_prof@email.com",       nota: 7.3 },
  { nombre: "Helena Castro",     correo: "helena.castro@email.com",     nota: 4.1 },
  { nombre: "Iván Delgado",      correo: "delgado.ivan@email.com",      nota: 8.2 },
  { nombre: "Julia Ortega",      correo: "j.ortega.msn@email.com",      nota: 9.7 },
  { nombre: "Kevin Blanca",      correo: "k.blanca88@email.com",        nota: 5.0 },
  { nombre: "Laura Méndez",      correo: "laura.mendez@email.com",      nota: 8.9 },
  { nombre: "Mario Silva",       correo: "silva.mario@email.com",       nota: 7.5 },
  { nombre: "Natalia Ríos",      correo: "n.rios.academia@email.com",   nota: 9.3 },
  { nombre: "Oscar Peña",        correo: "oscar.pena@email.com",        nota: 3.5 },
  { nombre: "Patricia Luna",     correo: "p.luna.vance@email.com",      nota: 8.6 },
  { nombre: "Quique Jara",       correo: "quique.jara@email.com",       nota: 7.0 },
  { nombre: "Rosa Valdés",       correo: "r.valdes.g@email.com",        nota: 9.4 },
  { nombre: "Sergio Pardo",      correo: "sergio.pardo@email.com",      nota: 6.8 },
  { nombre: "Teresa Vega",       correo: "t.vega.solis@email.com",      nota: 9.0 },
];

//GET

// Devuelve un alumno especifico por su ID
app.get('/alumnos/:id', (req, res) => {
  const alumno = alumnos.find((a) => a.id === Number(req.params.id));

  if (!alumno) {
    return res.status(404).json({
      error: 'Alumno no encontrado',
    });
  }

  res.json(alumno);
});
app.get('/alumnos', (req, res) => {
  const grado = req.query.grado;

  const resultado = grado ? alumnos.filter((a) => a.grado === grado) : alumnos;

  res.json(resultado);
});

//POST
// Registrar un nuevo alumno
app.post('/alumnos', (req, res) => {
  if (
    req.body === undefined ||
    req.body.nombre === undefined ||
    req.body.apellido === undefined ||
    req.body.grado === undefined ||
    req.body.seccion === undefined
  ) {
    return res.status(400).json({
      error:
        'Todos los campos son requeridos: nombre, apellido, grado, seccion',
    });
  }

  const { nombre, apellido, grado, seccion } = req.body;

  const nuevoAlumno = {
    id: idActual++,
    nombre,
    apellido,
    grado,
    seccion,
  };

  alumnos.push(nuevoAlumno);

  res.status(201).json({
    message: 'Alumno registrado existosamente',
    alumno: nuevoAlumno,
  });
});
//PUT

// Reemplaza todos los datos de un alumno, requiere todos los campos
app.put('/alumnos/:id', (req, res) => {
  if (req.body === undefined) {
    return res.status(400).json({
      error: 'El body no puede estar vacio',
    });
  }

  const alumno = alumnos.find((a) => a.id === Number(req.params.id));

  if (!alumno) {
    return res.status(404).json({
      error: 'Alumno no encontrado',
    });
  }

  const { nombre, apellido, grado, seccion } = req.body;

  alumno.nombre = nombre;
  alumno.apellido = apellido;
  alumno.grado = grado;
  alumno.seccion = seccion;

  res.json({
    message: 'Alumno actualizado exitosamente',
    alumno,
  });
});

//DELETE

// Elimina un alumno por su id
app.delete('/alumnos/:id', (req, res) => {
  const alumnoIndex = alumnos.findIndex((a) => a.id === Number(req.params.id));

  if (alumnoIndex === -1) {
    return res.status(404).json({
      message: 'Alumno no encontrado',
    });
  }

  alumnos.splice(alumnoIndex, 1);

  res.status(204).send();
});

// Captura cualquier solicitud que no coincida con las rutas definidas
app.use((req, res) => {
  res.status(404).json({
    error: 'Ruta no encontrada',
  });
});