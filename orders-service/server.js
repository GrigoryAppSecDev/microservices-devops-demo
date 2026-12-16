const express = require('express');
const app = express();
app.use(express.json());

let orders = [{ id: 1, item: 'book' }];

app.get('/health', (req, res) => res.json({ status: 'ok' }));
app.get('/orders', (req, res) => res.json(orders));

app.listen(3000, () => console.log('orders-service on :3000'));
