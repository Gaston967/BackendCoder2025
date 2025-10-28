
const express = require('express');
const router = express.Router();
const ProductManager = require('../Managers/ProductManager');
const pm = new ProductManager();


router.get('/', async (req, res) => {
  const products = await pm.getAll();
  res.json(products);
});


router.get('/:pid', async (req, res) => {
  const pid = req.params.pid;
  const product = await pm.getById(pid);
  if (!product) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(product);
});


router.post('/', async (req, res) => {
  const { title, description, code, price, status, stock, category, thumbnails } = req.body;
 
  if (!title || !description || !code || price == undefined || status == undefined || stock == undefined || !category || !Array.isArray(thumbnails)) {
    return res.status(400).json({ error: 'Faltan campos en el body' });
  }

  const newProductData = { title, description, code, price, status, stock, category, thumbnails };
  const newProduct = await pm.add(newProductData);
  res.status(201).json(newProduct);
});


router.put('/:pid', async (req, res) => {
  const pid = req.params.pid;
  const updatedFields = req.body;
  
  if (updatedFields.id) delete updatedFields.id;

  const updated = await pm.update(pid, updatedFields);
  if (!updated) {
    return res.status(404).json({ error: 'Producto no encontrado para actualizar' });
  }
  res.json(updated);
});


router.delete('/:pid', async (req, res) => {
  const pid = req.params.pid;
  const success = await pm.delete(pid);
  if (!success) {
    return res.status(404).json({ error: 'Producto no encontrado para eliminar' });
  }
  res.json({ message: 'Producto eliminado correctamente' });
});

module.exports = router;
