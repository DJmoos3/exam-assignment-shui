const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient } = require('@aws-sdk/lib-dynamodb');

// Skapas utanför handlern så att anslutningen återanvänds mellan anrop.
const docClient = DynamoDBDocumentClient.from(new DynamoDBClient({}), {
  marshallOptions: { removeUndefinedValues: true },
});

const isConditionFailed = (err) => err?.name === 'ConditionalCheckFailedException';

module.exports = { docClient, isConditionFailed };
