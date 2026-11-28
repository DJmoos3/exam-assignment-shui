const { verifyToken } = require('../utils/jwt');
const { UnauthorizedError } = require('../utils/errors');

// Kräver en giltig JWT i Authorization: Bearer <token>.
// Användaren läggs på request.event.user - aldrig från request body.
const authenticate = () => ({
  before: async (request) => {
    const { headers } = request.event;
    const header = headers?.authorization ?? headers?.Authorization;

    if (!header) {
      throw new UnauthorizedError('Missing Authorization header');
    }

    const [scheme, token] = header.split(' ');
    if (scheme?.toLowerCase() !== 'bearer' || !token) {
      throw new UnauthorizedError('Authorization header must be: Bearer <token>');
    }

    let payload;
    try {
      payload = verifyToken(token);
    } catch {
      throw new UnauthorizedError('Invalid or expired token');
    }

    if (typeof payload.username !== 'string') {
      throw new UnauthorizedError('Invalid token payload');
    }

    request.event.user = { username: payload.username };
  },
});

module.exports = { authenticate };
