import { neon } from "@netlify/neon";

const sql = neon(); // uses NETLIFY_DATABASE_URL

export const handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { username, password } = JSON.parse(event.body || "{}");

    const [user] = await sql`
      SELECT api_key, password
      FROM users
      WHERE username = ${username}
    `;

    if (!user || user.password !== password) {
      return { statusCode: 401, body: "Invalid username or password" };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ apiKey: user.api_key }),
    };
  } catch (err) {
    console.error("LOGIN ERROR:", err);
    return { statusCode: 500, body: "Server error" };
  }
};
