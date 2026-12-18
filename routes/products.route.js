const router = require('express').Router();
const { getProducts } = require('../controller/products/products.controller');

router.get('/', getProducts);

module.exports = router;