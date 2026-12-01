const User = require('../models/User');
const { generateToken } = require('../middleware/auth');

// Cookie options
const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// Register
const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, role, department } = req.body;

    // Validate inputs
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, university email, and password are required.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    // Check if user exists
    const existing = await User.findOne({ email: email.toLowerCase().trim() });
    if (existing) {
      return res.status(409).json({
        success: false,
        message: 'An account with this email address already exists.',
      });
    }

    // Create user
    const user = new User({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
      phone: phone ? phone.trim() : '',
      role: role || 'Student',
      department: department ? department.trim() : 'Campus Member',
    });

    await user.save();

    // Generate token
    const token = generateToken(user._id);

    // Set HttpOnly cookie
    res.cookie('token', token, cookieOptions);

    return res.status(201).json({
      success: true,
      message: 'Account created successfully.',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        department: user.department,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Login
const login = async (req, res, next) => {
  try {
    const { email, password, role: requestedRole } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password.',
      });
    }

    // Role-specific check if a role tab/type was specified
    if (requestedRole) {
      const normRequested = requestedRole.toLowerCase().trim();
      const userRoleLower = (user.role || 'student').toLowerCase();

      if (normRequested === 'host') {
        const isHostAuthorized = userRoleLower === 'host' || userRoleLower === 'staff';
        if (!isHostAuthorized) {
          return res.status(403).json({
            success: false,
            message: 'Access denied: This account does not have Campus Host or Desk privileges. Please use the Student Login tab.',
          });
        }
      } else if (normRequested === 'student') {
        const isHostOnly = userRoleLower === 'host';
        if (isHostOnly) {
          return res.status(403).json({
            success: false,
            message: 'Campus Host accounts must sign in via the Campus Host Login tab.',
          });
        }
      }
    }

    const token = generateToken(user._id);

    // Set HttpOnly cookie
    res.cookie('token', token, cookieOptions);

    return res.json({
      success: true,
      message: 'Signed in successfully.',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role,
        department: user.department,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    next(err);
  }
};

// Logout
const logout = (req, res) => {
  res.clearCookie('token', cookieOptions);
  return res.json({
    success: true,
    message: 'Signed out successfully.',
  });
};

// Get current user profile
const getCurrentUser = async (req, res) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: 'Not signed in',
    });
  }

  return res.json({
    success: true,
    user: {
      _id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      phone: req.user.phone,
      role: req.user.role,
      department: req.user.department,
      createdAt: req.user.createdAt,
    },
  });
};

module.exports = {
  register,
  login,
  logout,
  getCurrentUser,
};
