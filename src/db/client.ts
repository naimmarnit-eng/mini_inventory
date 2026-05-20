import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

const url = new URL(process.env.DATABASE_URL!);

const pool = mysql.createPool({
  host: url.hostname,
  port: Number(url.port),
  user: url.username,
  database: url.pathname.replace("/", ""),
});

export const db = drizzle(pool);