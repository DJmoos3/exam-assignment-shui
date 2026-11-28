const { BadRequestError } = require('../utils/errors');

const formatIssues = (issues) =>
  issues
    .map((issue) => (issue.path.length ? `${issue.path.join('.')}: ${issue.message}` : issue.message))
    .join('; ');

const parseJsonBody = (event) => {
  if (!event.body) {
    throw new BadRequestError('Request body is required');
  }

  const raw = event.isBase64Encoded
    ? Buffer.from(event.body, 'base64').toString('utf8')
    : event.body;

  try {
    return JSON.parse(raw);
  } catch {
    throw new BadRequestError('Request body must be valid JSON');
  }
};

// Validerar JSON-body mot ett Zod-schema.
// event.body ersätts med den validerade datan (okända fält tas bort).
const validateBody = (schema) => ({
  before: async (request) => {
    const result = schema.safeParse(parseJsonBody(request.event));
    if (!result.success) {
      throw new BadRequestError(`Invalid request data - ${formatIssues(result.error.issues)}`);
    }
    request.event.body = result.data;
  },
});

// Validerar queryparametrar mot ett Zod-schema.
const validateQuery = (schema) => ({
  before: async (request) => {
    const result = schema.safeParse(request.event.queryStringParameters ?? {});
    if (!result.success) {
      throw new BadRequestError(`Invalid query parameters - ${formatIssues(result.error.issues)}`);
    }
    request.event.queryStringParameters = result.data;
  },
});

module.exports = { validateBody, validateQuery };
