const { z } = require('zod');

const registerSchema = z.object({
  username: z
    .string()
    .trim()
    .min(3, 'must be at least 3 characters')
    .max(30, 'must be at most 30 characters')
    .regex(/^[A-Za-z0-9_-]+$/, 'may only contain letters, numbers, underscore and hyphen'),
  password: z
    .string()
    .min(8, 'must be at least 8 characters')
    .max(72, 'must be at most 72 characters'), // bcrypt använder max 72 byte
});

const loginSchema = z.object({
  username: z.string().trim().min(1, 'is required'),
  password: z.string().min(1, 'is required'),
});

module.exports = { registerSchema, loginSchema };
