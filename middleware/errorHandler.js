const { respond } = require('../utils/apiResponse');
const apiError = require('../utils/apiError');

const notFound = (req, res, next) => next(apiError(404, `Route not found: ${req.method} ${req.originalUrl}`));

const errorHandler = (err, req, res, next) => {
  if (err.name === 'CastError') return respond(res, 400, false, 'Invalid identifier or field value');
  if (err.code === 11000) return respond(res, 400, false, 'Email already exists');
  if (err.name === 'ValidationError') {
    return respond(res, 400, false, Object.values(err.errors).map((e) => e.message).join(', '));
  }
  const status = err.statusCode || err.status || 500;
  if (status >= 500) console.error(err);
  return respond(res, status, false, status >= 500 ? 'Internal server error' : err.message);
};

module.exports = { notFound, errorHandler };
