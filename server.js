// Importamos los módulos nativos de Node.js
const http = require('http'); // Para crear el servidor
const fs = require('fs');     // Para leer archivos del disco (File System)

// Creamos el servidor
const server = http.createServer((req, res) => {
    // Le decimos al navegador que le vamos a enviar un archivo HTML exitosamente (código 200)
    res.writeHead(200, { 'Content-Type': 'text/html' });
    
    // Leemos el archivo index.html y lo enviamos como respuesta
    fs.createReadStream(__dirname + '/index.html').pipe(res);
});

// Definimos el puerto y encendemos el servidor
const PUERTO = process.env.PORT || 3000;
server.listen(PUERTO, () => {
    console.log(`Servidor corriendo y escuchando en http://localhost:${PUERTO}`);
});