const fs = require('fs').promises;
const path = require('path');

class CartManager {
  constructor(filename = 'carts.json') {
    this.filePath = path.join(__dirname, '../data', filename);
  }

  async _readFile() {
    try {
      const content = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(content);
    } catch (err) {
      if (err.code === 'ENOENT') {
        await fs.writeFile(this.filePath, JSON.stringify([]));
        return [];
      } else {
        throw err;
      }
    }
  }

  async _writeFile(data) {
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
  }

  async createCart() {
    const carts = await this._readFile();
    let newId;
    if (carts.length === 0) newId = 1;
    else newId = carts[carts.length - 1].id + 1;

    const newCart = {
      id: newId,
      products: []
    };
    carts.push(newCart);
    await this._writeFile(carts);
    return newCart;
  }

  async getCartById(id) {
    const carts = await this._readFile();
    return carts.find(cart => cart.id == id);
  }

  async addProductToCart(cartId, productId) {
    const carts = await this._readFile();
    const cartIndex = carts.findIndex(c => c.id == cartId);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];
    const productEntry = cart.products.find(p => p.product == productId);
    if (productEntry) {
      productEntry.quantity++;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    carts[cartIndex] = cart;
    await this._writeFile(carts);
    return cart;
  }
}

module.exports = CartManager;
