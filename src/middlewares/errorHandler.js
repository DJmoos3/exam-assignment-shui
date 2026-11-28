const { AppError } = require('../utils/errors');
const { error } = require('../utils/response');

// Fångar alla fel och svarar alltid i formatet { "error": "..." }.
const errorHandler = () => ({
  onError: async (request) => {
    const { error: err } = request;

    if (err instanceof AppError) {
      request.response = error(err.statusCode, err.message);
      return;
    }

    console.error('Unhandled error:', err);
    request.response = error(500, 'Internal server error');
  },
});

module.exports = { errorHandler };
