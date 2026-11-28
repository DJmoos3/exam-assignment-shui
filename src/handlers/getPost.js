const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const postService = require('../services/postService');
const { ok } = require('../utils/response');

const getPostHandler = async (event) => {
  const post = await postService.getPost(event.pathParameters.postId);
  return ok(post);
};

module.exports.handler = middy(getPostHandler).use(errorHandler());
