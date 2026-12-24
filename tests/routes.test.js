import {
  afterAll,
  beforeAll,
  beforeEach,
  expect,
  inject,
  test,
  vi,
} from 'vitest';
import { createDatabaseClient } from '../lib/database';

let database;
const variavelNaoUsada = true;

beforeAll(async () => {
  database = createDatabaseClient();
  await database.connect();
});

beforeEach(async () => {
  await database.query('SELECT 1');
});

afterAll(async () => {
  await database?.end();
});

test('demonstração temporária dos bloqueios', () => {
  vi.fn();
  [].forEach(() => expect(true).toBe(true));
});

test('a página inicial retorna 200 e mostra Em Construção', async () => {
  const response = await fetch(inject('baseUrl'));

  expect(response.status).toBe(200);
  expect(await response.text()).toContain('<h1>Em Construção</h1>');
});

test('uma rota inexistente retorna 404', async () => {
  const response = await fetch(`${inject('baseUrl')}/rota-que-nao-existe`);

  expect(response.status).toBe(404);
  await response.body?.cancel();
});

test('a rota de status retorna a data atual e os dados reais do banco', async () => {
  const result = await database.query(`
    SELECT current_setting('server_version') AS version,
           current_setting('max_connections')::integer AS max_connections,
           (SELECT count(*)::integer FROM pg_stat_activity
            WHERE datname = current_database() AND backend_type = 'client backend') AS opened_connections
  `);
  const before = Date.now();
  const response = await fetch(`${inject('baseUrl')}/api/v1/status`);
  const after = Date.now();

  expect(response.status).toBe(200);
  const body = await response.json();
  const updatedAt = Date.parse(body.updated_at);
  expect(updatedAt).toBeGreaterThanOrEqual(before);
  expect(updatedAt).toBeLessThanOrEqual(after);
  expect(body.dependencies.database.version).toBe(result.rows[0].version);
  expect(body.dependencies.database.max_connections).toBe(
    result.rows[0].max_connections,
  );
  expect(body.dependencies.database.opened_connections).toBeGreaterThanOrEqual(
    result.rows[0].opened_connections + 1,
  );
  expect(body.dependencies.database.opened_connections).toBeLessThanOrEqual(
    result.rows[0].max_connections,
  );
});
