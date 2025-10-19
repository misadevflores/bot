// Importa las dependencias necesarias
const express = require('express');
const path = require('path');

// Crea una instancia de Express
const app = express();

// Configuración del puerto
const PORT = process.env.PORT || 3000;

// Sirve archivos estáticos (por ejemplo, frontend compilado)
app.use(express.static(path.join(__dirname, 'build')));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'build', 'index.html'));
});

// Manejo de rutas no encontradas (404)
app.use((req, res) => {
  res.status(404).send('404: Página no encontrada');
});

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
