
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 4000),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'pink_request',
  ssl: {
    minVersion: 'TLSv1.2'
  }
});

app.get('/', (req, res) => {
  res.send('Pink Request API is running');
});

app.get('/api/request-types', async (req, res) => {
  try {
    const [rows] = await db.query(
      'SELECT * FROM request_types'
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: 'Database connection failed'
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
