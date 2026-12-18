
import dotenv from "dotenv";
import pg from "pg";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,

  // Neon requires SSL in production.
  ssl: process.env.NODE_ENV === "production"
    ? { rejectUnauthorized: true }
    : false
});

pool.on("connect", () => {
  console.log("Connected to PostgreSQL!");
});

pool.on("error", (err) => {
  console.error("Unexpected database error:", err);
});

export default pool;
