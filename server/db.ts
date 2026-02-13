import "dotenv/config";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";

import * as schema from "../drizzle/schema";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL mancante. Imposta .env.local o .env.remote");
}

export const pool = mysql.createPool({
  uri: databaseUrl,
  connectionLimit: 10,
});

export const db = drizzle({
  client: pool,
  schema,
});
