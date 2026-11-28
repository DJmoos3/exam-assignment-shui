const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const { authenticate } = require('../middlewares/authenticate');
const { validateBody } = require('../middlewares/validate');
const { postBodySchema } = require('../schemas/postSchemas');
const postService = require('../services/postService');
const { created } = require('../utils/response');

const createPostHandler = async (event) => {
  const post = await postService.createPost({
    username: event.user.username,
    ...event.body,
  });
  return created({ message: 'Post created successfully', post });
};

module.exports.handler = middy(createPostHandler)
  .use(errorHandler())
  .use(authenticate())
  .use(validateBody(postBodySchema));
