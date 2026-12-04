const jwt = require('jsonwebtoken');
const User = require('../models/User');
const apiError = require('../utils/apiError');
const asyncHandler = require('../utils/asyncHandler');

const protect = asyncHandler(async (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return next(apiError(401, 'Authentication token is required'));

  let userId;
  try {
    ({ userId } = jwt.verify(header.slice(7), process.env.JWT_SECRET));
  } catch {
    return next(apiError(401, 'Invalid or expired token'));
  }
  if (!require('mongoose').isValidObjectId(userId)) return next(apiError(401, 'Invalid or expired token'));
  const user = await User.findById(userId);
  if (!user) return next(apiError(401, 'User no longer exists'));
  req.user = user;
  next();
});

module.exports = { protect };
