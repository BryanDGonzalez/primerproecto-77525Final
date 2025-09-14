const express = require('express');
const ProductManager = require('../managers/ProductManager');
const router = express.Router();
const pm = new ProductManager();

router.get('/', async (req, res) => {
  try {
    const { limit, page, query, sort } = req.query;
    
    // Parsear query parameters
    const options = {
      limit: limit ? parseInt(limit) : 10,
      page: page ? parseInt(page) : 1,
      query: {},
      sort: {}
    };

    // Procesar filtros de query
    if (query) {
      // Si query es un string, intentar parsearlo como JSON o usar como categoría
      try {
        options.query = JSON.parse(query);
      } catch {
        // Si no es JSON válido, usar como filtro de categoría
        options.query.category = query;
      }
    }

    // Procesar ordenamiento
    if (sort) {
      if (sort === 'asc' || sort === 'desc') {
        options.sort.price = sort;
      }
    }

    const result = await pm.getAll(options);
    res.json(result);
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({
      status: 'error',
      message: 'Error interno del servidor'
    });
  }
});

router.get('/:pid', async (req, res) => {
  const product = await pm.getById(req.params.pid);
  if (!product) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(product);
});

router.post('/', async (req, res) => {
  const { title, description, code, price, status, stock, category, thumbnails } = req.body;
  if (!title || !description || !code || price == null || status == null || stock == null || !category) {
    return res.status(400).json({ error: 'Faltan campos obligatorios' });
  }
  
  try {
    const newProduct = await pm.add({ title, description, code, price, status, stock, category, thumbnails: thumbnails || [] });
    
    // Emitir evento WebSocket si el servidor io está disponible
    const io = req.app.get('io');
    if (io) {
      io.emit('productCreated', newProduct);
    }
    
    res.status(201).json(newProduct);
  } catch (error) {
    console.error('Error al crear producto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

router.put('/:pid', async (req, res) => {
  const updated = await pm.update(req.params.pid, req.body);
  if (!updated) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(updated);
});

router.delete('/:pid', async (req, res) => {
  try {
    const deleted = await pm.delete(req.params.pid);
    if (!deleted) return res.status(404).json({ error: 'Producto no encontrado' });
    
    // Emitir evento WebSocket si el servidor io está disponible
    const io = req.app.get('io');
    if (io) {
      io.emit('productDeleted', req.params.pid);
    }
    
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    res.status(500).json({ error: 'Error interno del servidor' });
  }
});

module.exports = router; 