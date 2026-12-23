const Order = require('../models/orderModel');

// Create Order
const createOrder = async (req, res, next) => {
    try {
        const { userId, productName, quantity, price } = req.body;

        if (!userId || !productName || quantity === undefined || price === undefined) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1 || !Number.isFinite(price) || price < 0) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer and price must be a non-negative number"
            });
        }

        const totalAmount = quantity * price;

        const order = await Order.create({
            userId,
            productName,
            quantity,
            price,
            totalAmount
        });

        res.status(201).json({
            success: true,
            message: "Order created successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// Get All Orders
const getOrders = async (req, res, next) => {
    try {
        const orders = await Order.find();

        res.status(200).json({
            success: true,
            message: "Orders fetched successfully",
            data: orders
        });

    } catch (error) {
        next(error);
    }
};


// Update Order Status
const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;

        const allowedStatus = ['pending', 'shipped', 'delivered'];

        if (!allowedStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Use pending, shipped or delivered"
            });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// Delete Order
const deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
            data: order
        });

    } catch (error) {
        next(error);
    }
};


// Total Revenue Aggregation
const getTotalRevenue = async (req, res, next) => {
    try {
        const result = await Order.aggregate([
            {
                $group: {
                    _id: null,
                    totalRevenue: { $sum: "$totalAmount" }
                }
            }
        ]);

        const revenue = result.length > 0 ? result[0].totalRevenue : 0;

        res.status(200).json({
            success: true,
            message: "Total revenue calculated successfully",
            data: {
                totalRevenue: revenue
            }
        });

    } catch (error) {
        next(error);
    }
};


// Orders Per User Aggregation
const getOrdersPerUser = async (req, res, next) => {
    try {
        const result = await Order.aggregate([
            {
                $group: {
                    _id: "$userId",
                    totalOrders: { $sum: 1 },
                    totalAmount: { $sum: "$totalAmount" }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            message: "Orders per user fetched successfully",
            data: result
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createOrder,
    getOrders,
    updateOrderStatus,
    deleteOrder,
    getTotalRevenue,
    getOrdersPerUser
};