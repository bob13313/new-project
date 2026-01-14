const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const dbPath = path.join(__dirname, "_db.json");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ message: "Method Not Allowed" }) };
  }

  try {
    const { username, password } = JSON.parse(event.body);
    
    if (!username || !password) {
      return { 
        statusCode: 400, 
        body: JSON.stringify({ message: "Username and password required" })
      };
    }

    const db = JSON.parse(fs.readFileSync(dbPath));

    if (db.users.find(u => u.username === username)) {
      return { 
        statusCode: 400, 
        body: JSON.stringify({ message: "Username already exists" })
      };
    }

    const apiKey = crypto.randomBytes(16).toString("hex");
    db.users.push({ username, password, apiKey });
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

    return {
      statusCode: 200,
      body: JSON.stringify({ apiKey })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Server error" })
    };
  }
};