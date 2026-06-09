import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
});

export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Połączenie z MySQL nawiązane pomyślnie!");
    connection.release();
  } catch (error) {
    console.error("❌ Błąd połączenia z MySQL:", error);
    throw error;
  }
}
