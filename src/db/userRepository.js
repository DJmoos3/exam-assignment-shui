const { PutCommand, GetCommand } = require('@aws-sdk/lib-dynamodb');
const { docClient, isConditionFailed } = require('./client');

const TABLE = process.env.USERS_TABLE;

// Returnerar true om användaren skapades, false om användarnamnet redan finns.
const create = async (user) => {
  try {
    await docClient.send(
      new PutCommand({
        TableName: TABLE,
        Item: user,
        ConditionExpression: 'attribute_not_exists(#username)',
        ExpressionAttributeNames: { '#username': 'username' },
      })
    );
    return true;
  } catch (err) {
    if (isConditionFailed(err)) return false;
    throw err;
  }
};

const findByUsername = async (username) => {
  const { Item } = await docClient.send(
    new GetCommand({ TableName: TABLE, Key: { username } })
  );
  return Item ?? null;
};

module.exports = { create, findByUsername };
