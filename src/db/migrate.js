import { readFile } from "node:fs/promises";
import mysql from "mysql2/promise";
import { env } from "../config/env.js";

const schemaUrl = new URL("../../db/001_schema.sql", import.meta.url);
const sql = await readFile(schemaUrl, "utf8");
const { database, ...server } = env.db;

const connection = await mysql.createConnection({
  ...server,
  ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true },
  multipleStatements: true,
});

try {
  await connection.query("CREATE DATABASE IF NOT EXISTS ??", [database]);
  await connection.changeUser({ database });
  await connection.query(sql);
  const [tables] = await connection.query("SHOW TABLES");
  console.log(tables.map((row) => Object.values(row)[0]));
} finally {
  await connection.end();
}