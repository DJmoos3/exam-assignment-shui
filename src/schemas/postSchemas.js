const { z } = require('zod');

// Används för både POST (skapa) och PUT (uppdatera).
const postBodySchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, 'is required')
    .max(100, 'must be at most 100 characters'),
  content: z
    .string()
    .trim()
    .min(1, 'is required')
    .max(2000, 'must be at most 2000 characters'),
});

const getPostsQuerySchema = z.object({
  username: z.string().trim().min(1, 'must not be empty').max(30).optional(),
});

module.exports = { postBodySchema, getPostsQuerySchema };
