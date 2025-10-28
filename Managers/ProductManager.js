
const fs = require('fs').promises;
const path = require('path');

class ProductManager {
  constructor(filename = 'products.json') {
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

  async getAll() {
    return await this._readFile();
  }

  async getById(id) {
    const items = await this._readFile();
    return items.find(item => item.id == id);
  }

  async add(product) {
    const items = await this._readFile();
    
    let newId;
    if (items.length === 0) newId = 1;
    else newId = items[items.length - 1].id + 1;

    const newProduct = { id: newId, ...product };
    items.push(newProduct);
    await this._writeFile(items);
    return newProduct;
  }

  async update(id, updatedFields) {
    const items = await this._readFile();
    const index = items.findIndex(item => item.id == id);
    if (index === -1) return null;

    const current = items[index];
    
    const updated = { ...current, ...updatedFields, id: current.id };
    items[index] = updated;
    await this._writeFile(items);
    return updated;
  }

  async delete(id) {
    const items = await this._readFile();
    const index = items.findIndex(item => item.id == id);
    if (index === -1) return false;
    items.splice(index, 1);
    await this._writeFile(items);
    return true;
  }
}

module.exports = ProductManager;
