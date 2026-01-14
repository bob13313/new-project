const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "_db.json");

function readDB() {
  return JSON.parse(fs.readFileSync(dbPath));
}

function writeDB(db) {
  fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));
}

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  const apiKey = event.headers["x-api-key"];
  if (!apiKey) {
    return { statusCode: 401, body: "Missing API key" };
  }

  const db = readDB();
  const user = db.users.find(u => u.apiKey === apiKey);
  if (!user) {
    return { statusCode: 403, body: "Invalid API key" };
  }

  const { timestamp } = JSON.parse(event.body);
  
  // Filter out the message with matching timestamp
  db.messages = db.messages.filter(m => m.time !== timestamp);
  
  writeDB(db);

  return {
    statusCode: 200,
    body: JSON.stringify({ status: "deleted" })
  };
};