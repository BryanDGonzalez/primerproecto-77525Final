const express = require('express');
const ProductManager = require('../managers/ProductManager');
const CartManager = require('../managers/CartManager');
const router = express.Router();
const pm = new ProductManager();
const cm = new CartManager();

// Vista principal con productos paginados
router.get('/products', async (req, res) => {
  try {
    const { limit = 10, page = 1, category, sort } = req.query;
    
    const options = {
      limit: parseInt(limit),
      page: parseInt(page),
      query: {},
      sort: {}
    };

    // Filtro por categoría
    if (category) {
      options.query.category = category;
    }

    // Ordenamiento
    if (sort === 'asc' || sort === 'desc') {
      options.sort.price = sort;
    }

    const result = await pm.getAll(options);
    
    res.render('products', {
      title: 'Productos',
      products: result.payload,
      pagination: {
        totalPages: result.totalPages,
        currentPage: result.page,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        prevLink: result.prevLink,
        nextLink: result.nextLink
      },
      filters: {
        category,
        sort
      }
    });
  } catch (error) {
    console.error('Error al cargar productos:', error);
    res.render('products', {
      title: 'Productos',
      products: [],
      pagination: {},
      filters: {}
    });
  }
});

// Vista detallada de un producto
router.get('/products/:pid', async (req, res) => {
  try {
    const product = await pm.getById(req.params.pid);
    if (!product) {
      return res.status(404).render('error', {
        title: 'Producto no encontrado',
        message: 'El producto solicitado no existe'
      });
    }

    res.render('productDetail', {
      title: product.title,
      product
    });
  } catch (error) {
    console.error('Error al cargar producto:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Error al cargar el producto'
    });
  }
});

// Vista de un carrito específico
router.get('/carts/:cid', async (req, res) => {
  try {
    const cart = await cm.getCartById(req.params.cid);
    if (!cart) {
      return res.status(404).render('error', {
        title: 'Carrito no encontrado',
        message: 'El carrito solicitado no existe'
      });
    }

    res.render('cart', {
      title: `Carrito ${req.params.cid}`,
      cart,
      cartId: req.params.cid
    });
  } catch (error) {
    console.error('Error al cargar carrito:', error);
    res.status(500).render('error', {
      title: 'Error',
      message: 'Error al cargar el carrito'
    });
  }
});

module.exports = router;
