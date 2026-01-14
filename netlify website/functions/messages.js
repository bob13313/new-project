
const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "_db.json");

exports.handler = async () => {
  const db = JSON.parse(fs.readFileSync(dbPath));
  return {
    statusCode: 200,
    body: JSON.stringify(db.messages.slice(-50).reverse())
  };
};
