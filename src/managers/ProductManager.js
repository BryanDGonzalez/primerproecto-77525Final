const Product = require('../models/Product');

class ProductManager {
  async getAll(options = {}) {
    const {
      limit = 10,
      page = 1,
      query = {},
      sort = {}
    } = options;

    // Construir filtros
    let filter = {};
    
    // Filtro por categoría
    if (query.category) {
      filter.category = { $regex: query.category, $options: 'i' };
    }
    
    // Filtro por disponibilidad (status)
    if (query.status !== undefined) {
      filter.status = query.status === 'true' || query.status === true;
    }
    
    // Filtro por stock
    if (query.stock !== undefined) {
      if (query.stock === 'available') {
        filter.stock = { $gt: 0 };
      } else if (query.stock === 'unavailable') {
        filter.stock = { $eq: 0 };
      }
    }

    // Construir ordenamiento
    let sortOptions = {};
    if (sort.price) {
      sortOptions.price = sort.price === 'desc' ? -1 : 1;
    }

    // Calcular paginación
    const skip = (page - 1) * limit;

    try {
      const [products, totalDocs] = await Promise.all([
        Product.find(filter)
          .sort(sortOptions)
          .skip(skip)
          .limit(parseInt(limit))
          .lean(),
        Product.countDocuments(filter)
      ]);

      const totalPages = Math.ceil(totalDocs / limit);
      const hasPrevPage = page > 1;
      const hasNextPage = page < totalPages;
      const prevPage = hasPrevPage ? page - 1 : null;
      const nextPage = hasNextPage ? page + 1 : null;

      return {
        status: 'success',
        payload: products,
        totalPages,
        prevPage,
        nextPage,
        page: parseInt(page),
        hasPrevPage,
        hasNextPage,
        prevLink: hasPrevPage ? `?page=${prevPage}&limit=${limit}` : null,
        nextLink: hasNextPage ? `?page=${nextPage}&limit=${limit}` : null
      };
    } catch (error) {
      console.error('Error al obtener productos:', error);
      return {
        status: 'error',
        payload: [],
        totalPages: 0,
        prevPage: null,
        nextPage: null,
        page: 1,
        hasPrevPage: false,
        hasNextPage: false,
        prevLink: null,
        nextLink: null
      };
    }
  }

  async getById(id) {
    try {
      const product = await Product.findById(id).lean();
      return product;
    } catch (error) {
      console.error('Error al obtener producto por ID:', error);
      return null;
    }
  }

  async add(productData) {
    try {
      const newProduct = new Product(productData);
      await newProduct.save();
      return newProduct.toObject();
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw error;
    }
  }

  async update(id, updateData) {
    try {
      const updatedProduct = await Product.findByIdAndUpdate(
        id,
        updateData,
        { new: true, runValidators: true }
      ).lean();
      return updatedProduct;
    } catch (error) {
      console.error('Error al actualizar producto:', error);
      return null;
    }
  }

  async delete(id) {
    try {
      const deletedProduct = await Product.findByIdAndDelete(id);
      return !!deletedProduct;
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      return false;
    }
  }
}

module.exports = ProductManager; 