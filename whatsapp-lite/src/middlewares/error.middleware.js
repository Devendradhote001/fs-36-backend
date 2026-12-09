const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || "Internal server error";

  console.log(err);

  return res.status(statusCode).json({
    success: false, 
    message,
    err: err?.error,
  });
};

export default errorMiddleware;
