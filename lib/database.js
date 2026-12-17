import { Client } from 'pg';

export function createDatabaseClient() {
  const {
    DATABASE_URL,
    POSTGRES_USER,
    POSTGRES_PASSWORD,
    POSTGRES_DB,
    POSTGRES_HOST,
    POSTGRES_PORT,
  } = process.env;

  if (DATABASE_URL) {
    return new Client({
      connectionString: DATABASE_URL,
      ssl: true,
      enableChannelBinding: true,
    });
  }

  if (!POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DB) {
    throw new Error(
      'Configure DATABASE_URL ou informe POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB.',
    );
  }

  return new Client({
    host: POSTGRES_HOST || '127.0.0.1',
    port: POSTGRES_PORT || 5432,
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    database: POSTGRES_DB,
  });
}
