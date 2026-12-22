const express = require('express');
const app = express();
const port = 3000;
let siguienteId = 1;
let laptop = [];

app.use('/laptop',(req, res, next) => {
    console.log('Middleware ejecutado correctamente');
    next();
});
app.use(express.json());

app.post('/laptop', (req, res) => {
    console.log('Datos recibidos correctamente');
    if(!req.body.marca || !req.body.modelo || !req.body.procesador ) {
        return res.status(400).send('Faltan datos obligatorios');
    }
    req.body.id = siguienteId++;
    laptop.push(req.body);
    res.send(req.body);
});

app.get('/laptop/:id', (req, res) => {
    console.log('Datos recibidos correctamente');
    const id = req.params.id;
    const laptopEncontrado = laptop.find(l => l.id === parseInt(id));
    if (laptopEncontrado) {
        //si encuentra datos
        res.send(laptopEncontrado);
    } else {
        //si no encuentra datos
        res.status(404).send('La Laptop con ese id no encontrada');
    }
});

app.get('/laptop', (req, res) => {
    console.log('Datos recibidos correctamente');
    console.log(req.body);
    res.send(laptop);
    //si no encuenta datos
    if (laptop.length === 0) {
        res.status(404).send('No hay laptops registradas');
    }
});

app.put('/laptop/:id', (req, res)=> {
    console.log('Datos recibidos correctamente');
    const id = req.params.id;
    if (id !== -1 && id !== undefined) {
        console.log(`Datos recibidos correctamente del id: ${id}`);
        res.send(req.body);
    } else {
        res.status(404).send('La Laptop con ese id no encontrada');
    }
});

app.delete('/laptop/:id', (req, res) => {
    console.log('Datos recibidos correctamente');
    const id = req.params.id;
    if (id !== -1 && id !== undefined) {
        console.log(`Datos recibidos correctamente del id: ${id}`);
        res.send(`Laptop con id ${id} eliminada correctamente`);
    } else {
        res.status(404).send('La Laptop con ese id no encontrada');
    }
});

app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto http://localhost:${port}`);
});