require('dotenv').config();

const express = require('express');
const cors = require('cors');

const connectDB = require('./config/db');
const orderRoutes = require('./routes/orderRoutes');
const errorMiddleware = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: "Order Management API is running"
    });
});

app.use('/api/orders', orderRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});