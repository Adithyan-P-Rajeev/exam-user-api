const User = require('../models/User');
const asyncHandler = require('../utils/asyncHandler');
const { respond } = require('../utils/apiResponse');
const generateToken = require('../utils/token');
const apiError = require('../utils/apiError');

const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body || {};
  if (![name, email, password].every((value) => typeof value === 'string' && value.trim())) throw apiError(400, 'Name, email, and password are required and must be strings');
  if (password.length < 6) throw apiError(400, 'Password must be at least 6 characters');
  const user = await User.create({ name, email, password });
  return respond(res, 201, true, 'User created successfully', { user, token: generateToken(user._id) });
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body || {};
  if (typeof email !== 'string' || !email.trim() || typeof password !== 'string' || !password) throw apiError(400, 'Email and password are required and must be strings');
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
  if (!user || !(await user.comparePassword(password))) throw apiError(401, 'Invalid email or password');
  const safeUser = user.toJSON();
  return respond(res, 200, true, 'Login successful', { user: safeUser, token: generateToken(user._id) });
});

const getUsers = asyncHandler(async (req, res) => respond(res, 200, true, 'Users retrieved successfully', await User.find()));
const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw apiError(404, 'User not found');
  return respond(res, 200, true, 'User retrieved successfully', user);
});
const updateUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select('+password');
  if (!user) throw apiError(404, 'User not found');
  const { name, email, password } = req.body || {};
  if ([name, email, password].some((value) => value !== undefined && typeof value !== 'string')) throw apiError(400, 'Fields must be strings');
  if (name !== undefined) user.name = name;
  if (email !== undefined) user.email = email;
  if (password !== undefined) {
    if (password.length < 6) throw apiError(400, 'Password must be at least 6 characters');
    user.password = password;
  }
  await user.save();
  return respond(res, 200, true, 'User updated successfully', user);
});
const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw apiError(404, 'User not found');
  return respond(res, 200, true, 'User deleted successfully');
});

module.exports = { register, login, getUsers, getUser, updateUser, deleteUser };
