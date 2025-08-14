export const notFound = (_req, _res, next) => {
  const err = new Error('Route not found');
  err.status = 404;
  next(err);
};

export const errorHandler = (err, _req, res, _next) => {
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: err.message || 'Internal Server Error',
    status
  });
};
