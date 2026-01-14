import { neon } from "@netlify/neon";
import crypto from "crypto";

const sql = neon(); // uses NETLIFY_DATABASE_URL

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { username, password } = JSON.parse(event.body || "{}");

    if (!username || !password) {
      return { statusCode: 400, body: "Username and password required" };
    }

    // Check if user exists
    const existing =
      await sql`SELECT 1 FROM users WHERE username = ${username}`;

    if (existing.length > 0) {
      return { statusCode: 400, body: "Username already exists" };
    }

    const apiKey = crypto.randomBytes(16).toString("hex");

    await sql`
      INSERT INTO users (username, password, api_key)
      VALUES (${username}, ${password}, ${apiKey})
    `;

    return {
      statusCode: 200,
      body: JSON.stringify({ apiKey }),
    };
  } catch (err) {
    console.error("REGISTER ERROR:", err);
    return { statusCode: 500, body: "Server error" };
  }
};
