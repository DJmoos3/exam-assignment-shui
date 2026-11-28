const bcrypt = require('bcryptjs');
const userRepository = require('../db/userRepository');
const { signToken } = require('../utils/jwt');
const { ConflictError, UnauthorizedError } = require('../utils/errors');

const SALT_ROUNDS = 10;

const register = async ({ username, password }) => {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  const created = await userRepository.create({
    username,
    passwordHash,
    createdAt: new Date().toISOString(),
  });

  if (!created) {
    throw new ConflictError('Username is already registered');
  }

  // Lösenordshashen lämnar aldrig servicelagret.
  return { username };
};

const login = async ({ username, password }) => {
  const user = await userRepository.findByUsername(username);
  const passwordMatches = user && (await bcrypt.compare(password, user.passwordHash));

  // Samma felmeddelande oavsett om användaren saknas eller lösenordet är fel.
  if (!passwordMatches) {
    throw new UnauthorizedError('Invalid username or password');
  }

  const token = signToken({ username: user.username });
  return { token, username: user.username };
};

module.exports = { register, login };
