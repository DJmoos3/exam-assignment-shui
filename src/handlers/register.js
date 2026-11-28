const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const { validateBody } = require('../middlewares/validate');
const { registerSchema } = require('../schemas/authSchemas');
const authService = require('../services/authService');
const { created } = require('../utils/response');

const registerHandler = async (event) => {
  const { username } = await authService.register(event.body);
  return created({ message: 'User registered successfully', username });
};

module.exports.handler = middy(registerHandler)
  .use(errorHandler())
  .use(validateBody(registerSchema));
