const errorMiddleware = (err, req, res, next) => {
    console.log(err);

    if (err.name === 'CastError') {
        return res.status(400).json({
            success: false,
            message: "Invalid order ID"
        });
    }

    if (err.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: err.message
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};

module.exports = errorMiddleware;