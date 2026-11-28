const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const { authenticate } = require('../middlewares/authenticate');
const { validateBody } = require('../middlewares/validate');
const { postBodySchema } = require('../schemas/postSchemas');
const postService = require('../services/postService');
const { ok } = require('../utils/response');

const updatePostHandler = async (event) => {
  const post = await postService.updatePost({
    postId: event.pathParameters.postId,
    username: event.user.username,
    ...event.body,
  });
  return ok({ message: 'Post updated successfully', post });
};

module.exports.handler = middy(updatePostHandler)
  .use(errorHandler())
  .use(authenticate())
  .use(validateBody(postBodySchema));
