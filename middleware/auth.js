const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Frontend se 'x-auth-token' naam se token aayega
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ message: 'Authorization Denied! No Token Found.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Session Expired! Please Login Again.' });
  }
};