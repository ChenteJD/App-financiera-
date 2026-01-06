const { dynamoDB } = require('../config/dynamo');
const { PutCommand, ScanCommand, DeleteCommand } = require("@aws-sdk/lib-dynamodb");

// We'll use a single table "MiLanaData" for simplicity.
// Ensure this table exists in AWS DynamoDB with PK="id" (String)
const TABLE_NAME = "MiLanaData";

class FinanceModel {
  static async setGoal(goalData) {
    const params = {
      TableName: TABLE_NAME,
      Item: {
        id: "GOAL", // Singleton for simplicity per user
        ...goalData
      }
    };
    return await dynamoDB.send(new PutCommand(params));
  }

  static async getGoal() {
    const params = {
      TableName: TABLE_NAME,
      FilterExpression: "id = :id",
      ExpressionAttributeValues: {
        ":id": "GOAL"
      }
    };
    // Since we use ID as PK, we should use GetItem (GetCommand) ideally if we were sure.
    // But Scan is fine for small prototype or if we're just filtering.
    // Better: Helper function to get by ID.
    // For this prototype we assume Table PK is 'id'.
    return await dynamoDB.send(new ScanCommand(params));
  }
  
  // Transactions
  static async addTransaction(transaction) {
    const id = `TX#${Date.now()}`;
    const params = {
      TableName: TABLE_NAME,
      Item: {
        id: id,
        type: 'TRANSACTION',
        ...transaction
      }
    };
    return await dynamoDB.send(new PutCommand(params));
  }

  static async getTransactions() {
    const params = {
      TableName: TABLE_NAME,
      FilterExpression: "#type = :type",
      ExpressionAttributeNames: {
        "#type": "type"
      },
      ExpressionAttributeValues: {
        ":type": "TRANSACTION"
      }
    };
    return await dynamoDB.send(new ScanCommand(params));
  }
}

module.exports = FinanceModel;
