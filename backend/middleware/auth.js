const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Extract token from the Authorization header (Expected format: "Bearer <token>")
  const authHeader = req.header('Authorization');
  let token = null;

  if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1];
  }

  // Deny access if no token is provided
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  // Validate the JWT token using the secret key
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // Attach the decoded user data to the request object for use in controllers
    req.user = decoded.user;
    next(); // Proceed to the next middleware or controller
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
