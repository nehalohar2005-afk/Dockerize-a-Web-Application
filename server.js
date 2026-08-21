const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Database Connection String (Docker Compose मधून येईल)
const DB_URI = process.env.DB_URI || 'mongodb://mongo:27017/mydatabase';

mongoose.connect(DB_URI)
  .then(() => console.log('MongoDB Connected Successfully!'))
  .catch(err => console.log('Database Connection Error:', err));

app.get('/', (req, res) => {
  res.send('<h1>Hello from Dockerized Node.js App behind Nginx!</h1>');
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});