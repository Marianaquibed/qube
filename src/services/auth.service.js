import argon2 from "argon2";
import { findByEmail } from "../repositories/users.repository.js";

const dummyHash = await argon2.hash("qube-sin-usuario");

export async function authenticate(email, password) {
  const user = await findByEmail(email);
  const matches = await argon2.verify(user?.password_hash ?? dummyHash, password);
  if (!user || !user.active || !matches) return null;
  return { id: user.id, name: user.name, role: user.role };
}