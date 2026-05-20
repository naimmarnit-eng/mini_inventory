import "dotenv/config";
import type { Config } from "drizzle-kit";

const url = new URL(process.env.DATABASE_URL!);

export default {
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "mysql",

  dbCredentials: {
    host: url.hostname,
    port: Number(url.port),
    user: url.username,
    database: url.pathname.replace("/", ""),
  },
} satisfies Config;