const response = (statusCode, body) => ({
  statusCode,
  headers: { 'Content-Type': 'application/json' },
  body: body === undefined ? '' : JSON.stringify(body),
});

const ok = (body) => response(200, body);
const created = (body) => response(201, body);
const noContent = () => response(204);
const error = (statusCode, message) => response(statusCode, { error: message });

module.exports = { response, ok, created, noContent, error };
