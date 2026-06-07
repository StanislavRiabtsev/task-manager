import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

// Создаём пул подключений к MySQL
export const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
});

// Функция проверки подключения
export async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Подключение к MySQL успешно!");
    connection.release();
  } catch (error) {
    console.error("❌ Ошибка подключения к MySQL:", error);
    throw error;
  }
}
