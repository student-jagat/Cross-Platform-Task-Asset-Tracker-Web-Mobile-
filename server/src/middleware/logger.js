// Logger middleware with response timing metric injection
const requestTimer = (req, res, next) => {
  const start = process.hrtime();

  const originalEnd = res.end;
  res.end = function (...args) {
    if (!res.headersSent) {
      const diff = process.hrtime(start);
      const timeInMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
      res.setHeader('X-Response-Time', `${timeInMs}ms`);
    }
    return originalEnd.apply(this, args);
  };

  res.on('finish', () => {
    const diff = process.hrtime(start);
    const timeInMs = (diff[0] * 1e3 + diff[1] * 1e-6).toFixed(2);
    console.log(`[API ${req.method}] ${req.originalUrl} - Status ${res.statusCode} (${timeInMs}ms)`);
  });

  next();
};

module.exports = { requestTimer };
