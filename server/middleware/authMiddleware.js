const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  // Postman ke Header se token nikalna
  const token = req.header('x-auth-token');

  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // Token se user ki ID aur Role nikal kar req mein daal dena
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};