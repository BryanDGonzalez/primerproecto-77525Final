const Cart = require('../models/Cart');
const Product = require('../models/Product');

class CartManager {
  async getAll() {
    try {
      const carts = await Cart.find().populate('products.product').lean();
      return carts;
    } catch (error) {
      console.error('Error al obtener carritos:', error);
      return [];
    }
  }

  async createCart() {
    try {
      const newCart = new Cart();
      await newCart.save();
      return newCart.toObject();
    } catch (error) {
      console.error('Error al crear carrito:', error);
      throw error;
    }
  }

  async getCartById(id) {
    try {
      const cart = await Cart.findById(id).populate('products.product').lean();
      return cart;
    } catch (error) {
      console.error('Error al obtener carrito por ID:', error);
      return null;
    }
  }

  async addProductToCart(cartId, productId, quantity = 1) {
    try {
      // Verificar que el producto existe
      const product = await Product.findById(productId);
      if (!product) {
        throw new Error('Producto no encontrado');
      }

      const cart = await Cart.findById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      // Buscar si el producto ya existe en el carrito
      const existingProduct = cart.products.find(
        item => item.product.toString() === productId
      );

      if (existingProduct) {
        // Si existe, incrementar la cantidad
        existingProduct.quantity += quantity;
      } else {
        // Si no existe, agregarlo
        cart.products.push({
          product: productId,
          quantity: quantity
        });
      }

      await cart.save();
      return await this.getCartById(cartId);
    } catch (error) {
      console.error('Error al agregar producto al carrito:', error);
      throw error;
    }
  }

  async removeProductFromCart(cartId, productId) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      cart.products = cart.products.filter(
        item => item.product.toString() !== productId
      );

      await cart.save();
      return await this.getCartById(cartId);
    } catch (error) {
      console.error('Error al eliminar producto del carrito:', error);
      throw error;
    }
  }

  async updateCartProducts(cartId, products) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      // Validar que todos los productos existen
      for (const item of products) {
        const product = await Product.findById(item.product);
        if (!product) {
          throw new Error(`Producto ${item.product} no encontrado`);
        }
      }

      cart.products = products;
      await cart.save();
      return await this.getCartById(cartId);
    } catch (error) {
      console.error('Error al actualizar productos del carrito:', error);
      throw error;
    }
  }

  async updateProductQuantity(cartId, productId, quantity) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      const product = cart.products.find(
        item => item.product.toString() === productId
      );

      if (!product) {
        throw new Error('Producto no encontrado en el carrito');
      }

      if (quantity <= 0) {
        // Si la cantidad es 0 o menor, eliminar el producto
        cart.products = cart.products.filter(
          item => item.product.toString() !== productId
        );
      } else {
        product.quantity = quantity;
      }

      await cart.save();
      return await this.getCartById(cartId);
    } catch (error) {
      console.error('Error al actualizar cantidad del producto:', error);
      throw error;
    }
  }

  async clearCart(cartId) {
    try {
      const cart = await Cart.findById(cartId);
      if (!cart) {
        throw new Error('Carrito no encontrado');
      }

      cart.products = [];
      await cart.save();
      return await this.getCartById(cartId);
    } catch (error) {
      console.error('Error al limpiar carrito:', error);
      throw error;
    }
  }
}

module.exports = CartManager; 