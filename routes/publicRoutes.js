const express = require('express');
const router = express.Router();
const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data');

// Home - show all products
router.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/index.html'));
});

// Product page (dynamic detail)
router.get('/product/:id', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/product.html'));
});

// Users page
router.get('/users', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/users.html'));
});

// Orders page
router.get('/orders', (req, res) => {
    res.sendFile(path.join(__dirname, '../views/orders.html'));
});

module.exports = router;