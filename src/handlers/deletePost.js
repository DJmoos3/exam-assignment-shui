const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const { authenticate } = require('../middlewares/authenticate');
const postService = require('../services/postService');
const { noContent } = require('../utils/response');

const deletePostHandler = async (event) => {
  await postService.deletePost({
    postId: event.pathParameters.postId,
    username: event.user.username,
  });
  return noContent();
};

module.exports.handler = middy(deletePostHandler)
  .use(errorHandler())
  .use(authenticate());
