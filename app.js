var express = require('express');
var MySQL = require('mysql2');


    var app = express();
    const puerto = process.env.puerto || 3000;
    app.listen(puerto, function () {
        console.log('El SERVIDOR ESTA JALANDO👌:' +puerto);
    });

    app.get('/', function (req, res) {
        res.send('Ruta de Inicio');
    });