const AppError = require('../utils/AppError');

const cart = [];

exports.getCart = (req, res, next) => {
    res.status(200).json({
        status: 'success',
        data: { cart }
    });
};

exports.addToCart = (req, res, next) => {
    const { productId, quantity } = req.body;
    
    if (!productId || !quantity) {
        return next(new AppError('Product ID and quantity are required', 400));
    }

    cart.push({ productId, quantity });

    res.status(200).json({
        status: 'success',
        message: 'Item added to cart',
        data: { cart }
    });
};