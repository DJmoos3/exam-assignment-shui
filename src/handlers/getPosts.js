const { middy } = require('../utils/middy');
const { errorHandler } = require('../middlewares/errorHandler');
const { validateQuery } = require('../middlewares/validate');
const { getPostsQuerySchema } = require('../schemas/postSchemas');
const postService = require('../services/postService');
const { ok } = require('../utils/response');

const getPostsHandler = async (event) => {
  const posts = await postService.getPosts(event.queryStringParameters);
  return ok(posts);
};

module.exports.handler = middy(getPostsHandler)
  .use(errorHandler())
  .use(validateQuery(getPostsQuerySchema));
