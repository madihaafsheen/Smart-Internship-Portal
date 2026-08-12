const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Student = require('../models/Student');
const Company = require('../models/Company');
const Admin = require('../models/Admin');
const { getMockData, saveMockData } = require('../config/db');

// Helper to generate JWT Token
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'secretkey', {
    expiresIn: '7d'
  });
};

// Register user (Student or Company)
exports.register = async (req, res) => {
  const { role, name, companyName, email, password, phone, website, location, description } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ message: 'Email, password, and role are required' });
  }

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    if (global.useMockDB) {
      const db = getMockData();
      
      // Check if user exists
      const existingUser = db.users.find(u => u.email.toLowerCase() === email.toLowerCase());
      if (existingUser) {
        return res.status(400).json({ message: 'User already exists with this email' });
      }

      const newId = 'mock_user_' + Date.now();
      let newUser = {
        _id: newId,
        email: email.toLowerCase(),
        password: hashedPassword,
        role,
        createdAt: new Date().toISOString()
      };

      if (role === 'Student') {
        if (!name) return res.status(400).json({ message: 'Name is required for students' });
        newUser = {
          ...newUser,
          name,
          phone: phone || '',
          college: '',
          degree: '',
          skills: [],
          resume: '',
          profileImage: ''
        };
      } else if (role === 'Company') {
        if (!companyName) return res.status(400).json({ message: 'Company name is required' });
        newUser = {
          ...newUser,
          companyName,
          website: website || '',
          location: location || '',
          description: description || '',
          logo: ''
        };
      } else {
        return res.status(400).json({ message: 'Invalid role configuration' });
      }

      db.users.push(newUser);
      saveMockData(db);

      const token = generateToken(newId, role);
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = newUser;

      return res.status(201).json({
        token,
        user: userWithoutPassword
      });
    } else {
      // MongoDB Mode
      if (role === 'Student') {
        if (!name) return res.status(400).json({ message: 'Name is required for students' });
        let student = await Student.findOne({ email: email.toLowerCase() });
        if (student) return res.status(400).json({ message: 'Student already exists' });

        student = new Student({
          name,
          email: email.toLowerCase(),
          password: hashedPassword,
          phone: phone || ''
        });

        await student.save();
        const token = generateToken(student._id, 'Student');
        return res.status(201).json({
          token,
          user: {
            _id: student._id,
            name: student.name,
            email: student.email,
            role: 'Student',
            phone: student.phone,
            college: student.college,
            degree: student.degree,
            skills: student.skills,
            resume: student.resume,
            profileImage: student.profileImage
          }
        });
      } else if (role === 'Company') {
        if (!companyName) return res.status(400).json({ message: 'Company name is required' });
        let company = await Company.findOne({ email: email.toLowerCase() });
        if (company) return res.status(400).json({ message: 'Company already exists' });

        company = new Company({
          companyName,
          email: email.toLowerCase(),
          password: hashedPassword,
          website: website || '',
          location: location || '',
          description: description || ''
        });

        await company.save();
        const token = generateToken(company._id, 'Company');
        return res.status(201).json({
          token,
          user: {
            _id: company._id,
            companyName: company.companyName,
            email: company.email,
            role: 'Company',
            website: company.website,
            location: company.location,
            description: company.description,
            logo: company.logo
          }
        });
      } else {
        return res.status(400).json({ message: 'Invalid role configuration' });
      }
    }
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// Login user (Student, Company, Admin)
exports.login = async (req, res) => {
  const { role, email, username, password } = req.body;

  if (!role || !password) {
    return res.status(400).json({ message: 'Role and password are required' });
  }

  try {
    if (global.useMockDB) {
      const db = getMockData();
      let user = null;

      if (role === 'Admin') {
        if (!username) return res.status(400).json({ message: 'Username is required for Admin' });
        user = db.admins.find(a => a.username.toLowerCase() === username.toLowerCase());
      } else {
        if (!email) return res.status(400).json({ message: 'Email is required' });
        user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
      }

      if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }

      const token = generateToken(user._id, role);
      
      // Remove password from response
      const { password: _, ...userWithoutPassword } = user;

      return res.json({
        token,
        user: userWithoutPassword
      });
    } else {
      // MongoDB Mode
      let user = null;
      let userResponse = {};

      if (role === 'Student') {
        if (!email) return res.status(400).json({ message: 'Email is required' });
        user = await Student.findOne({ email: email.toLowerCase() });
        if (user) {
          userResponse = {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: 'Student',
            phone: user.phone,
            college: user.college,
            degree: user.degree,
            skills: user.skills,
            resume: user.resume,
            profileImage: user.profileImage
          };
        }
      } else if (role === 'Company') {
        if (!email) return res.status(400).json({ message: 'Email is required' });
        user = await Company.findOne({ email: email.toLowerCase() });
        if (user) {
          userResponse = {
            _id: user._id,
            companyName: user.companyName,
            email: user.email,
            role: 'Company',
            website: user.website,
            location: user.location,
            description: user.description,
            logo: user.logo
          };
        }
      } else if (role === 'Admin') {
        if (!username) return res.status(400).json({ message: 'Username is required' });
        user = await Admin.findOne({ username: username.toLowerCase() });
        if (user) {
          userResponse = {
            _id: user._id,
            username: user.username,
            role: 'Admin'
          };
        }
      } else {
        return res.status(400).json({ message: 'Invalid role classification' });
      }

      if (!user) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }

      const token = generateToken(user._id, role);
      return res.json({
        token,
        user: userResponse
      });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
};

// Forgot Password
exports.forgotPassword = async (req, res) => {
  const { email, role, newPassword } = req.body; // In a production system this sends an email, for this mini-project we update the password directly for demonstration if provided, otherwise send mock reset email

  if (!email || !role) {
    return res.status(400).json({ message: 'Email and role are required' });
  }

  try {
    const hashedPassword = newPassword ? await bcrypt.hash(newPassword, 10) : null;
    
    if (global.useMockDB) {
      const db = getMockData();
      const user = db.users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
      
      if (!user) {
        return res.status(404).json({ message: 'No registered user found with this email' });
      }

      if (hashedPassword) {
        user.password = hashedPassword;
        saveMockData(db);
        console.log(`[MOCK EMAIL] Password updated for ${email}`);
        return res.json({ message: 'Password reset successfully!' });
      } else {
        console.log(`[MOCK EMAIL] Password reset instructions sent to ${email}`);
        return res.json({ message: 'Password reset instructions sent to your email. (Fallback mode: please supply "newPassword" in request body to write changes directly)' });
      }
    } else {
      // MongoDB Mode
      let user = null;
      if (role === 'Student') {
        user = await Student.findOne({ email: email.toLowerCase() });
      } else if (role === 'Company') {
        user = await Company.findOne({ email: email.toLowerCase() });
      }

      if (!user) {
        return res.status(404).json({ message: 'No registered user found with this email' });
      }

      if (hashedPassword) {
        user.password = hashedPassword;
        await user.save();
        return res.json({ message: 'Password reset successfully!' });
      } else {
        console.log(`[EMAIL] Password reset link sent to ${email}`);
        return res.json({ message: 'Password reset instructions sent to your email. (Please supply "newPassword" to write changes directly)' });
      }
    }
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({ message: 'Server error during password reset request' });
  }
};
