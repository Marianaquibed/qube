import { pool } from "../config/db.js";

export async function findByEmail(email) {
  const [rows] = await pool.execute(
    "SELECT id, name, password_hash, role, active FROM users WHERE email = ?",
    [email],
  );
  return rows[0];
}

export async function findById(id) {
  const [rows] = await pool.execute(
    "SELECT id, name, role, active FROM users WHERE id = ?",
    [id],
  );
  return rows[0];
}