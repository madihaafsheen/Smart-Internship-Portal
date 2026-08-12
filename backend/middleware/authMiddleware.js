const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Admin = require('../models/Admin');
const { getMockData } = require('../config/db');

// Main auth guard middleware
const auth = async (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ message: 'No token provided, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey');
    req.user = decoded; // Contains id and role
    
    // Check if the user still exists
    if (global.useMockDB) {
      const db = getMockData();
      if (req.user.role === 'Admin') {
        const admin = db.admins.find(a => a._id === req.user.id);
        if (!admin) return res.status(401).json({ message: 'Authorization denied, admin user not found' });
      } else {
        const user = db.users.find(u => u._id === req.user.id);
        if (!user) return res.status(401).json({ message: 'Authorization denied, user not found' });
      }
    } else {
      if (req.user.role === 'Student') {
        const student = await Student.findById(req.user.id).select('-password');
        if (!student) return res.status(401).json({ message: 'Authorization denied, student profile not found' });
      } else if (req.user.role === 'Company') {
        const company = await Company.findById(req.user.id).select('-password');
        if (!company) return res.status(401).json({ message: 'Authorization denied, company profile not found' });
      } else if (req.user.role === 'Admin') {
        const admin = await Admin.findById(req.user.id).select('-password');
        if (!admin) return res.status(401).json({ message: 'Authorization denied, admin not found' });
      } else {
        return res.status(401).json({ message: 'Invalid role token context' });
      }
    }
    
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token is invalid or expired' });
  }
};

// Role check middleware maker
const checkRole = (roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied. Unauthorized role permissions.' });
    }
    next();
  };
};

module.exports = {
  auth,
  checkRole
};
