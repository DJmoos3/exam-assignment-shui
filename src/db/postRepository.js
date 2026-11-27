const {
  PutCommand,
  GetCommand,
  ScanCommand,
  QueryCommand,
  UpdateCommand,
  DeleteCommand,
} = require('@aws-sdk/lib-dynamodb');
const { docClient, isConditionFailed } = require('./client');

const TABLE = process.env.POSTS_TABLE;
const USERNAME_INDEX = 'UsernameIndex';

const newestFirst = (a, b) => b.createdAt.localeCompare(a.createdAt);

// Hämtar alla sidor från Scan/Query (DynamoDB returnerar max 1 MB per anrop).
const collectPages = async (buildCommand) => {
  const items = [];
  let lastKey;
  do {
    const result = await docClient.send(buildCommand(lastKey));
    items.push(...(result.Items ?? []));
    lastKey = result.LastEvaluatedKey;
  } while (lastKey);
  return items;
};

const create = async (post) => {
  await docClient.send(new PutCommand({ TableName: TABLE, Item: post }));
  return post;
};

const findById = async (id) => {
  const { Item } = await docClient.send(
    new GetCommand({ TableName: TABLE, Key: { id } })
  );
  return Item ?? null;
};

const findAll = async () => {
  const items = await collectPages(
    (ExclusiveStartKey) => new ScanCommand({ TableName: TABLE, ExclusiveStartKey })
  );
  return items.sort(newestFirst);
};

// Index-frågan returnerar redan inlägg sorterade på createdAt (nyast först).
const findByUsername = async (username) =>
  collectPages(
    (ExclusiveStartKey) =>
      new QueryCommand({
        TableName: TABLE,
        IndexName: USERNAME_INDEX,
        KeyConditionExpression: '#username = :username',
        ExpressionAttributeNames: { '#username': 'username' },
        ExpressionAttributeValues: { ':username': username },
        ScanIndexForward: false,
        ExclusiveStartKey,
      })
  );

// Returnerar det uppdaterade inlägget, eller null om det inte finns.
const update = async (id, { title, content, updatedAt }) => {
  try {
    const { Attributes } = await docClient.send(
      new UpdateCommand({
        TableName: TABLE,
        Key: { id },
        UpdateExpression: 'SET #title = :title, #content = :content, updatedAt = :updatedAt',
        ConditionExpression: 'attribute_exists(#id)',
        ExpressionAttributeNames: {
          '#id': 'id',
          '#title': 'title',
          '#content': 'content',
        },
        ExpressionAttributeValues: {
          ':title': title,
          ':content': content,
          ':updatedAt': updatedAt,
        },
        ReturnValues: 'ALL_NEW',
      })
    );
    return Attributes;
  } catch (err) {
    if (isConditionFailed(err)) return null;
    throw err;
  }
};

// Returnerar true om inlägget raderades, false om det inte fanns.
const remove = async (id) => {
  try {
    await docClient.send(
      new DeleteCommand({
        TableName: TABLE,
        Key: { id },
        ConditionExpression: 'attribute_exists(#id)',
        ExpressionAttributeNames: { '#id': 'id' },
      })
    );
    return true;
  } catch (err) {
    if (isConditionFailed(err)) return false;
    throw err;
  }
};

module.exports = { create, findById, findAll, findByUsername, update, remove };
