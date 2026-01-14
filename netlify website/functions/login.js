const fs = require("fs");
const path = require("path");
const dbPath = path.join(__dirname, "_db.json");

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { username, password } = JSON.parse(event.body);
    const db = JSON.parse(fs.readFileSync(dbPath));

    const user = db.users.find(u => u.username === username && u.password === password);
    
    if (!user) {
      return { 
        statusCode: 401, 
        body: JSON.stringify({ message: "Invalid username or password" })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ apiKey: user.apiKey })
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ message: "Server error" })
    };
  }
};