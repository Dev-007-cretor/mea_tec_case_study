const jwt = require('jsonwebtoken');
const User = require('../models/usesModels');

exports.protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split(' ')[1] : null;

    if (!token) return res.status(401).json({ message: 'Not authorized, token missing' });
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "d4a5f3e012f09b38cfa54d4b7e33df4a86e8b8c02d2bb97d3e91c3f80a56b09a0f9a5a874e3a54f4b2a4d8b6f7d0d6e9");
    if (!decoded || !decoded.id) return res.status(401).json({ message: 'Invalid token' });

    const user = await User.findById(decoded.id).select('-password');
    if (!user) return res.status(401).json({ message: 'User not found' });

    req.user = user; 
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message || error);
    return res.status(401).json({ message: 'Not authorized' });
  }
};
