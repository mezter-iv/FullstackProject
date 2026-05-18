const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const dbConfig = {
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'mydb',
};

async function getConnection() {
  return await mysql.createConnection(dbConfig);
}

// GET all products (optional ?category= filter)
app.get('/products', async (req, res) => {
  try {
    const conn = await getConnection();
    const { category } = req.query;
    let [rows] = category
      ? await conn.execute('SELECT * FROM products WHERE category = ?', [category])
      : await conn.execute('SELECT * FROM products');
    await conn.end();
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// GET single product
app.get('/products/:id', async (req, res) => {
  try {
    const conn = await getConnection();
    const [rows] = await conn.execute('SELECT * FROM products WHERE id = ?', [req.params.id]);
    await conn.end();
    if (rows.length === 0) return res.status(404).json({ error: 'Product not found' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// POST create product
app.post('/products', async (req, res) => {
  const { name, category, price, stock, description } = req.body;
  if (!name || !category || price == null || stock == null) {
    return res.status(400).json({ error: 'name, category, price, stock are required' });
  }
  try {
    const conn = await getConnection();
    const [result] = await conn.execute(
      'INSERT INTO products (name, category, price, stock, description) VALUES (?, ?, ?, ?, ?)',
      [name, category, price, stock, description || null]
    );
    await conn.end();
    res.status(201).json({ id: result.insertId, name, category, price, stock, description });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// PUT update product
app.put('/products/:id', async (req, res) => {
  const { name, category, price, stock, description } = req.body;
  try {
    const conn = await getConnection();
    const [result] = await conn.execute(
      'UPDATE products SET name=?, category=?, price=?, stock=?, description=? WHERE id=?',
      [name, category, price, stock, description, req.params.id]
    );
    await conn.end();
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ id: Number(req.params.id), name, category, price, stock, description });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

// DELETE product
app.delete('/products/:id', async (req, res) => {
  try {
    const conn = await getConnection();
    const [result] = await conn.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
    await conn.end();
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Database error' });
  }
});

app.get('/health', (_, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));