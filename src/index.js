const express = require('express');
const mysql = require('mysql2');

const app = express();

function conectar() {
  const connection = mysql.createConnection({
    host: 'db',
    user: 'root',
    password: 'root123',
    database: 'holamundo'
  });

  connection.connect((err) => {
    if (err) {
      console.log('MySQL no está listo, reintentando en 3 segundos...');
      setTimeout(conectar, 3000);
      return;
    }
    console.log('Conectado a MySQL');

    app.get('/', (req, res) => {
      connection.query('SELECT "Hola Mundo desde MySQL!" AS mensaje', (err, results) => {
        if (err) {
          res.send('Error: ' + err.message);
          return;
        }
        res.send(`<h1>${results[0].mensaje}</h1>`);
      });
    });

    app.listen(3000, () => {
      console.log('Servidor corriendo en puerto 3000');
    });
  });
}

conectar();