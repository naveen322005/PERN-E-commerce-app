const pool = require('../db');

class Product {
  static async getAll() {
    const query = 'SELECT * FROM products ORDER BY created_at DESC';
    const { rows } = await pool.query(query);
    return rows;
  }

  static async getById(id) {
    const query = 'SELECT * FROM products WHERE id = $1';
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }

  static async create(productData) {
    const { name, description, price, image_url } = productData;
    const query = `
      INSERT INTO products (name, description, price, image_url)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;
    const { rows } = await pool.query(query, [name, description, price, image_url]);
    return rows[0];
  }

  static async update(id, productData) {
    const { name, description, price, image_url } = productData;
    const query = `
      UPDATE products
      SET name = $1, description = $2, price = $3, image_url = $4, updated_at = CURRENT_TIMESTAMP
      WHERE id = $5
      RETURNING *
    `;
    const { rows } = await pool.query(query, [name, description, price, image_url, id]);
    return rows[0];
  }

  static async delete(id) {
    const query = 'DELETE FROM products WHERE id = $1 RETURNING *';
    const { rows } = await pool.query(query, [id]);
    return rows[0];
  }
}

module.exports = Product;
