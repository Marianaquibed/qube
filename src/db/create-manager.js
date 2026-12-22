import { createInterface } from "node:readline/promises";
import argon2 from "argon2";
import { pool } from "../config/db.js";

const rl = createInterface({ input: process.stdin, output: process.stdout });

try {
  const name = (await rl.question("Nombre: ")).trim();
  const email = (await rl.question("Correo: ")).trim().toLowerCase();
  const password = await rl.question("Contraseña (mínimo 10 caracteres): ");

  if (!name || !email.includes("@") || password.length < 10) {
    throw new Error("Datos no válidos");
  }

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });
  await pool.execute(
    "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, 'gestor')",
    [name, email, passwordHash],
  );
  console.log("Gestor creado");
} finally {
  rl.close();
  await pool.end();
}