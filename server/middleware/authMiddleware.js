import jwt from 'jsonwebtoken';
import { User } from '../models/index.js';

export const protect = async (req, res, next) => {
  let token;

  // 1. Check for the Bearer token in headers
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];

      // 2. Verify token
      // FIX: Added a fallback string just in case process.env.JWT_SECRET isn't loading
      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_fallback_secret');

      // 3. Attach user to request
      // IMPORTANT: Ensure your Login controller signs the token using { id: user.id }
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] }
      });

      // 4. Safety check
      if (!req.user) {
        return res.status(401).json({ message: 'User no longer exists in the database' });
      }

      return next(); 
      
    } catch (error) {
      console.error("Auth Middleware Error:", error.message);
      // Specific messages help you debug faster
      const message = error.name === 'TokenExpiredError' ? 'Session expired' : 'Invalid token';
      return res.status(401).json({ message });
    }
  }

  // 5. Fallback if no token is present
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};