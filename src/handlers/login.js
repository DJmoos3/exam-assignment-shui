const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const { validateBody } = require('../middlewares/validate');
const { loginSchema } = require('../schemas/authSchemas');
const authService = require('../services/authService');
const { ok } = require('../utils/response');

const loginHandler = async (event) => {
  const { token, username } = await authService.login(event.body);
  return ok({ message: 'Login successful', token, username });
};

module.exports.handler = middy(loginHandler)
  .use(errorHandler())
  .use(validateBody(loginSchema));
