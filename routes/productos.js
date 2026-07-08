const express = require('express');
const router = express.Router();

let productos = [
  { id: 1, nombre: 'Laptop', precio: 899 },
  { id: 2, nombre: 'Mouse', precio: 25 }
];

router.get('/', (req, res) => {
  res.json(productos);
});

router.post('/', (req, res) => {
  const nuevoProducto = {
    id: productos.length + 1,
    nombre: req.body.nombre,
    precio: req.body.precio
  };
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

module.exports = router;