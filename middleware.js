const logMiddleware = (req, res, next) => {
  logger.log(`Request: ${req.url}`);
  next();
};
export default logMiddleware;