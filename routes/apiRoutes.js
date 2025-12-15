const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

const dataPath = path.join(__dirname, '../data');

const readJSON = (file) => JSON.parse(fs.readFileSync(path.join(dataPath, file), 'utf-8'));
const writeJSON = (file, data) => fs.writeFileSync(path.join(dataPath, file), JSON.stringify(data, null, 2));

//
// PRODUCTS CRUD
//
router.get('/products', (req, res) => res.json(readJSON('products.json')));

router.get('/product/:id', (req, res) => {
    const products = readJSON('products.json');
    const product = products.find(p => p.id == req.params.id);
    if (!product) return res.status(404).json({ message: 'Not found' });
    res.json(product);
});

router.post('/product', (req, res) => {
    const products = readJSON('products.json');
    const newProduct = {
        id: products.length ? products[products.length - 1].id + 1 : 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(newProduct);
    writeJSON('products.json', products);
    res.status(201).json(newProduct);
});

router.put('/product/:id', (req, res) => {
    const products = readJSON('products.json');
    const i = products.findIndex(p => p.id == req.params.id);
    if (i === -1) return res.status(404).json({ message: 'Not found' });
    products[i] = {...products[i], ...req.body };
    writeJSON('products.json', products);
    res.json(products[i]);
});

router.delete('/product/:id', (req, res) => {
    let products = readJSON('products.json');
    products = products.filter(p => p.id != req.params.id);
    writeJSON('products.json', products);
    res.json({ message: 'Deleted' });
});

//
// USERS CRUD
//
router.get('/users', (req, res) => res.json(readJSON('users.json')));

router.post('/user', (req, res) => {
    const users = readJSON('users.json');
    const newUser = {
        id: users.length ? users[users.length - 1].id + 1 : 1,
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    writeJSON('users.json', users);
    res.status(201).json(newUser);
});

router.put('/user/:id', (req, res) => {
    const users = readJSON('users.json');
    const i = users.findIndex(u => u.id == req.params.id);
    if (i === -1) return res.status(404).json({ message: 'Not found' });
    users[i] = {...users[i], ...req.body };
    writeJSON('users.json', users);
    res.json(users[i]);
});

router.delete('/user/:id', (req, res) => {
    let users = readJSON('users.json');
    users = users.filter(u => u.id != req.params.id);
    writeJSON('users.json', users);
    res.json({ message: 'Deleted' });
});

//
// ORDERS CRUD
//
router.get('/orders', (req, res) => res.json(readJSON('orders.json')));

router.post('/order', (req, res) => {
    const orders = readJSON('orders.json');
    const newOrder = {
        id: orders.length ? orders[orders.length - 1].id + 1 : 1,
        userId: req.body.userId,
        productId: req.body.productId,
        quantity: req.body.quantity
    };
    orders.push(newOrder);
    writeJSON('orders.json', orders);
    res.status(201).json(newOrder);
});

router.put('/order/:id', (req, res) => {
    const orders = readJSON('orders.json');
    const i = orders.findIndex(o => o.id == req.params.id);
    if (i === -1) return res.status(404).json({ message: 'Not found' });
    orders[i] = {...orders[i], ...req.body };
    writeJSON('orders.json', orders);
    res.json(orders[i]);
});

router.delete('/order/:id', (req, res) => {
    let orders = readJSON('orders.json');
    orders = orders.filter(o => o.id != req.params.id);
    writeJSON('orders.json', orders);
    res.json({ message: 'Deleted' });
});

module.exports = router;