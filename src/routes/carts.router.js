const express = require('express');
const CartManager = require('../managers/CartManager');
const router = express.Router();
const cm = new CartManager();

// Crear un nuevo carrito
router.post('/', async (req, res) => {
  try {
    const newCart = await cm.createCart();
    res.status(201).json(newCart);
  } catch (error) {
    console.error('Error al crear carrito:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Obtener un carrito por ID con productos completos
router.get('/:cid', async (req, res) => {
  try {
    const cart = await cm.getCartById(req.params.cid);
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(cart);
  } catch (error) {
    console.error('Error al obtener carrito:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

// Agregar producto al carrito
router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const { quantity } = req.body;
    const updatedCart = await cm.addProductToCart(req.params.cid, req.params.pid, quantity || 1);
    res.json(updatedCart);
  } catch (error) {
    console.error('Error al agregar producto al carrito:', error);
    if (error.message === 'Carrito no encontrado' || error.message === 'Producto no encontrado') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
});

// Eliminar un producto específico del carrito
router.delete('/:cid/products/:pid', async (req, res) => {
  try {
    const updatedCart = await cm.removeProductFromCart(req.params.cid, req.params.pid);
    res.json(updatedCart);
  } catch (error) {
    console.error('Error al eliminar producto del carrito:', error);
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
});

// Actualizar todos los productos del carrito
router.put('/:cid', async (req, res) => {
  try {
    const { products } = req.body;
    if (!Array.isArray(products)) {
      return res.status(400).json({ error: 'El body debe contener un array de productos' });
    }
    
    const updatedCart = await cm.updateCartProducts(req.params.cid, products);
    res.json(updatedCart);
  } catch (error) {
    console.error('Error al actualizar productos del carrito:', error);
    if (error.message === 'Carrito no encontrado' || error.message.includes('no encontrado')) {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
});

// Actualizar solo la cantidad de un producto específico
router.put('/:cid/products/:pid', async (req, res) => {
  try {
    const { quantity } = req.body;
    if (quantity === undefined || quantity < 0) {
      return res.status(400).json({ error: 'La cantidad debe ser un número mayor o igual a 0' });
    }
    
    const updatedCart = await cm.updateProductQuantity(req.params.cid, req.params.pid, quantity);
    res.json(updatedCart);
  } catch (error) {
    console.error('Error al actualizar cantidad del producto:', error);
    if (error.message === 'Carrito no encontrado' || error.message === 'Producto no encontrado en el carrito') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
});

// Eliminar todos los productos del carrito
router.delete('/:cid', async (req, res) => {
  try {
    const updatedCart = await cm.clearCart(req.params.cid);
    res.json(updatedCart);
  } catch (error) {
    console.error('Error al limpiar carrito:', error);
    if (error.message === 'Carrito no encontrado') {
      res.status(404).json({ error: error.message });
    } else {
      res.status(500).json({ error: 'Error interno del servidor' });
    }
  }
});

module.exports = router; 