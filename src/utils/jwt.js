const jwt = require('jsonwebtoken');

const TOKEN_EXPIRES_IN = '1h';

const signToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    algorithm: 'HS256',
    expiresIn: TOKEN_EXPIRES_IN,
  });

// Kastar om token är ogiltig, manipulerad eller utgången.
const verifyToken = (token) =>
  jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });

module.exports = { signToken, verifyToken };
