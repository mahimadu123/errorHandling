const AppError = require('../utils/AppError');

// Dummy Database
const products = [
    { id: 1, name: 'Laptop', price: 1200 },
    { id: 2, name: 'Phone', price: 800 }
];

exports.getAllProducts = (req, res, next) => {
    res.status(200).json({
        status: 'success',
        results: products.length,
        data: { products }
    });
};

exports.getProductById = (req, res, next) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    
    if (!product) {
        return next(new AppError('No product found with that ID', 404));
    }

    res.status(200).json({
        status: 'success',
        data: { product }
    });
};

exports.createProduct = (req, res, next) => {
    const { name, price } = req.body;
    if (!name || !price) {
        return next(new AppError('Please provide product name and price', 400));
    }

    const newProduct = { id: products.length + 1, name, price };
    products.push(newProduct);

    res.status(201).json({
        status: 'success',
        data: { product: newProduct }
    });
};