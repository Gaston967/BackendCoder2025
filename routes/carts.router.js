
const express = require('express');
const router = express.Router();
const CartManager = require('../Managers/CartManager');
const cartMgr = new CartManager();


router.post('/', async (req, res) => {
  const newCart = await cartMgr.createCart();
  res.status(201).json(newCart);
});


router.get('/:cid', async (req, res) => {
  const cid = req.params.cid;
  const cart = await cartMgr.getCartById(cid);
  if (!cart) {
    return res.status(404).json({ error: 'Carrito no encontrado' });
  }
  res.json(cart.products);
});


router.post('/:cid/product/:pid', async (req, res) => {
  const cid = req.params.cid;
  const pid = req.params.pid;
  const updatedCart = await cartMgr.addProductToCart(cid, pid);
  if (!updatedCart) {
    return res.status(404).json({ error: 'Carrito no encontrado para agregar producto' });
  }
  res.json(updatedCart);
});

module.exports = router;
