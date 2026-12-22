import session from "express-session";
import expressMySQLSession from "express-mysql-session";
import { env } from "./env.js";
import { pool } from "./db.js";

const MySQLStore = expressMySQLSession(session);
const store = new MySQLStore({ createDatabaseTable: false }, pool);

export const sessionMiddleware = session({
  name: "qube.sid",
  secret: env.sessionSecret,
  store,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: env.nodeEnv === "production",
    sameSite: "lax",
    maxAge: 12 * 60 * 60 * 1000,
  },
});