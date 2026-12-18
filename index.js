const express = require('express');
const app = express();
const dotenv = require('dotenv');
dotenv.config();
const productsRouter = require('./routes/products.route');
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Helloooo World!');
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

app.use('/products', productsRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});