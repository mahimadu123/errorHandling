const AppError = require('../utils/AppError');

exports.login = (req, res, next) => {
    const { email, password } = req.body;
    
    if (!email || !password) {
        return next(new AppError('Please provide email and password!', 400));
    }

    // Dummy validation example
    if (email !== 'test@example.com' || password !== 'password123') {
        return next(new AppError('Incorrect email or password', 401));
    }

    res.status(200).json({
        status: 'success',
        message: 'Logged in successfully'
    });
};