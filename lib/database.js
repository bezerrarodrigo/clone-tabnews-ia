import { Client } from 'pg';

export function createDatabaseClient() {
  const {
    POSTGRES_USER,
    POSTGRES_PASSWORD,
    POSTGRES_DB,
    POSTGRES_HOST,
    POSTGRES_PORT,
  } = process.env;

  if (!POSTGRES_USER || !POSTGRES_PASSWORD || !POSTGRES_DB) {
    throw new Error(
      'POSTGRES_USER, POSTGRES_PASSWORD e POSTGRES_DB são obrigatórios.',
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
