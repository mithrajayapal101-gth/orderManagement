const express = require('express');

const router = express.Router();

const {
    createOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder,
    getTotalRevenue,
    getOrdersPerUser
} = require('../controllers/orderController');

router.post('/', createOrder);

router.get('/', getOrders);

router.get('/stats/revenue', getTotalRevenue);

router.get('/stats/user-orders', getOrdersPerUser);

router.patch('/:id/status', updateOrderStatus);

router.delete('/:id', deleteOrder);

module.exports = router;