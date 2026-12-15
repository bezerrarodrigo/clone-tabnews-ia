import { createDatabaseClient } from '../../../../lib/database';

export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

export async function GET() {
  const client = createDatabaseClient();

  try {
    await client.connect();
    const result = await client.query(`
      SELECT current_setting('server_version') || '-incorreta' AS version,
             current_setting('max_connections')::integer AS max_connections,
             (SELECT count(*)::integer FROM pg_stat_activity
              WHERE datname = current_database() AND backend_type = 'client backend') AS opened_connections
    `);

    return Response.json({
      updated_at: new Date().toISOString(),
      dependencies: { database: result.rows[0] },
    });
  } finally {
    await client.end();
  }
}
