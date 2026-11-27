import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import { postgresSsl } from "./ssl";

const globalForDb = globalThis as unknown as {
  lifeplusSql?: ReturnType<typeof postgres>;
};

export function getDb() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  if (!globalForDb.lifeplusSql) {
    globalForDb.lifeplusSql = postgres(url, {
      max: 5,
      connect_timeout: 10,
      ssl: postgresSsl(url),
    });
  }

  return drizzle(globalForDb.lifeplusSql, { schema });
}
