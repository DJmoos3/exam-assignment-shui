const { randomUUID } = require('node:crypto');
const postRepository = require('../db/postRepository');
const { NotFoundError, ForbiddenError } = require('../utils/errors');

const assertOwner = (post, username) => {
  if (post.username !== username) {
    throw new ForbiddenError('You are not allowed to modify this post');
  }
};

const getPosts = async ({ username } = {}) =>
  username ? postRepository.findByUsername(username) : postRepository.findAll();

const getPost = async (postId) => {
  const post = await postRepository.findById(postId);
  if (!post) {
    throw new NotFoundError('Post not found');
  }
  return post;
};

const createPost = async ({ username, title, content }) => {
  const now = new Date().toISOString();

  return postRepository.create({
    id: `post-${randomUUID()}`,
    username,
    isGuest: false,
    title,
    content,
    createdAt: now,
    updatedAt: now,
  });
};

const updatePost = async ({ postId, username, title, content }) => {
  const post = await getPost(postId);
  assertOwner(post, username);

  const updated = await postRepository.update(postId, {
    title,
    content,
    updatedAt: new Date().toISOString(),
  });

  if (!updated) {
    throw new NotFoundError('Post not found');
  }
  return updated;
};

const deletePost = async ({ postId, username }) => {
  const post = await getPost(postId);
  assertOwner(post, username);

  const deleted = await postRepository.remove(postId);
  if (!deleted) {
    throw new NotFoundError('Post not found');
  }
};

module.exports = { getPosts, getPost, createPost, updatePost, deletePost };
